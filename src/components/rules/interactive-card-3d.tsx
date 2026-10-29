import { useState, useRef, useEffect, useCallback } from "react";
import { RefreshCw, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface InteractiveCard3DProps {
  frontImage: string;
  backImage: string;
  cardName: string;
  accentColor?: string;
  categoryKey: string;
}

type FaceMode = "auto" | "front" | "back" | "manual";

export function InteractiveCard3D({
  frontImage,
  backImage,
  cardName,
  categoryKey,
}: InteractiveCard3DProps) {
  const [faceMode, setFaceMode] = useState<FaceMode>("auto");
  const [isDragging, setIsDragging] = useState(false);
  const [isDrawAnimating, setIsDrawAnimating] = useState(false);
  const [showWiggleHint, setShowWiggleHint] = useState(true);

  // Lưu trữ góc xoay thực tế
  const rotationRef = useRef({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Theo dõi thao tác pointer
  const pointerStartRef = useRef<{
    x: number;
    y: number;
    rotX: number;
    rotY: number;
    time: number;
  } | null>(null);

  // Cập nhật transform trực tiếp lên DOM để đạt 60-120 FPS không gây re-render
  const applyTransform = useCallback((rotX: number, rotY: number) => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  }, []);

  // Khi đổi category -> Kích hoạt animation rút & lật lá bài mới
  useEffect(() => {
    setIsDrawAnimating(true);
    setFaceMode("front");
    rotationRef.current = { x: 0, y: 0 };
    applyTransform(0, 0);

    const timer = setTimeout(() => {
      setIsDrawAnimating(false);
    }, 700);

    return () => clearTimeout(timer);
  }, [categoryKey, applyTransform]);

  // Tắt gợi ý rung sau 3 giây
  useEffect(() => {
    const hintTimer = setTimeout(() => {
      setShowWiggleHint(false);
    }, 3000);
    return () => clearTimeout(hintTimer);
  }, []);

  // Xử lý bắt đầu chạm / nhấp chuột
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Chỉ kích hoạt khi click chuột trái hoặc chạm màn hình
    if (e.button !== 0) return;

    // Bắt giữ con trỏ để không bị mất khi kéo ra ngoài thẻ
    e.currentTarget.setPointerCapture(e.pointerId);

    // Dừng auto-spin và hint khi người dùng chủ động tương tác
    if (faceMode === "auto") {
      setFaceMode("manual");
    }
    setShowWiggleHint(false);
    setIsDragging(true);

    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rotX: rotationRef.current.x,
      rotY: rotationRef.current.y,
      time: performance.now(),
    };
  };

  // Xử lý di chuyển chuột / kéo thẻ
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.clientX;
    const clientY = e.clientY;

    // Cập nhật vị trí vệt sáng phản quang (Foil Sheen)
    const normX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const normY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

    if (sheenRef.current) {
      sheenRef.current.style.setProperty("--sheen-x", `${normX * 100}%`);
      sheenRef.current.style.setProperty("--sheen-y", `${normY * 100}%`);
      sheenRef.current.style.opacity = isDragging ? "0.6" : "0.35";
    }

    // Đang kéo thẻ (Drag)
    if (isDragging && pointerStartRef.current) {
      const deltaX = clientX - pointerStartRef.current.x;
      const deltaY = clientY - pointerStartRef.current.y;

      // Độ nhạy xoay: 0.55 độ/pixel
      const sensitivity = 0.55;
      const nextY = pointerStartRef.current.rotY + deltaX * sensitivity;

      // Khống chế góc trục dọc (Pitch max ±35 độ) theo Cognitive Load Theory
      const rawX = pointerStartRef.current.rotX - deltaY * sensitivity;
      const clampedX = Math.max(-35, Math.min(35, rawX));

      rotationRef.current = { x: clampedX, y: nextY };

      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = requestAnimationFrame(() => {
        applyTransform(clampedX, nextY);
      });
      return;
    }

    // Rê chuột tự do (Hover Parallax Tilt khi không kéo và không ở auto-spin)
    if (!isDragging && faceMode !== "auto" && !isDrawAnimating) {
      const tiltX = (0.5 - normY) * 16;
      const baseRotY = rotationRef.current.y;
      const tiltY = (normX - 0.5) * 16;

      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = requestAnimationFrame(() => {
        applyTransform(tiltX, baseRotY + tiltY);
      });
    }
  };

  // Xử lý buông chuột / kết thúc kéo
  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Bỏ qua nếu pointer capture đã tự nhả
    }

    if (!pointerStartRef.current) {
      setIsDragging(false);
      return;
    }

    const start = pointerStartRef.current;
    const duration = performance.now() - start.time;
    const distance = Math.hypot(e.clientX - start.x, e.clientY - start.y);

    setIsDragging(false);
    pointerStartRef.current = null;

    // Phân biệt Click nhanh (<260ms và dịch chuyển <6px) -> Lật mặt 180°
    if (duration < 260 && distance < 6) {
      handleFlipQuick();
      return;
    }

    // Snap-to-face: Hút về mặt trước (0°) hoặc mặt sau (180°) nếu góc gần chạm
    const normY = ((rotationRef.current.y % 360) + 360) % 360;
    let targetY = rotationRef.current.y;

    if (normY < 45 || normY > 315) {
      // Gần mặt trước
      targetY = Math.round(rotationRef.current.y / 360) * 360;
      setFaceMode("front");
    } else if (normY > 135 && normY < 225) {
      // Gần mặt sau
      targetY = Math.round((rotationRef.current.y - 180) / 360) * 360 + 180;
      setFaceMode("back");
    } else {
      setFaceMode("manual");
    }

    rotationRef.current = { x: 0, y: targetY };
    applyTransform(0, targetY);
  };

  const handlePointerLeave = () => {
    if (!isDragging && faceMode !== "auto" && !isDrawAnimating) {
      applyTransform(rotationRef.current.x, rotationRef.current.y);
      if (sheenRef.current) {
        sheenRef.current.style.opacity = "0";
      }
    }
  };

  // Lật nhanh mặt trước/sau
  const handleFlipQuick = () => {
    setShowWiggleHint(false);
    const currentY = rotationRef.current.y;
    const norm = ((currentY % 360) + 360) % 360;
    const isShowingFront = norm < 90 || norm > 270;

    const targetY = isShowingFront
      ? Math.round(currentY / 360) * 360 + 180
      : Math.round((currentY - 180) / 360) * 360 + 360;

    rotationRef.current = { x: 0, y: targetY };
    setFaceMode(isShowingFront ? "back" : "front");
    applyTransform(0, targetY);
  };

  // Điều khiển từ các nút bấm trợ năng
  const selectFace = (mode: "front" | "back") => {
    setShowWiggleHint(false);
    setFaceMode(mode);
    const targetY = mode === "front" ? 0 : 180;
    rotationRef.current = { x: 0, y: targetY };
    applyTransform(0, targetY);
  };

  const toggleAutoSpin = () => {
    setShowWiggleHint(false);
    if (faceMode === "auto") {
      setFaceMode("front");
      rotationRef.current = { x: 0, y: 0 };
      applyTransform(0, 0);
    } else {
      setFaceMode("auto");
      if (cardRef.current) {
        cardRef.current.style.transform = "";
      }
    }
  };

  const resetRotation = () => {
    setShowWiggleHint(false);
    setFaceMode("front");
    rotationRef.current = { x: 0, y: 0 };
    applyTransform(0, 0);
  };

  // Hỗ trợ điều khiển bàn phím (WCAG 2.1.1)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      handleFlipQuick();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setFaceMode("manual");
      rotationRef.current.y -= 15;
      applyTransform(rotationRef.current.x, rotationRef.current.y);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setFaceMode("manual");
      rotationRef.current.y += 15;
      applyTransform(rotationRef.current.x, rotationRef.current.y);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFaceMode("manual");
      rotationRef.current.x = Math.min(35, rotationRef.current.x + 10);
      applyTransform(rotationRef.current.x, rotationRef.current.y);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setFaceMode("manual");
      rotationRef.current.x = Math.max(-35, rotationRef.current.x - 10);
      applyTransform(rotationRef.current.x, rotationRef.current.y);
    }
  };

  const isAutoSpin = faceMode === "auto" && !isDragging && !isDrawAnimating;

  return (
    <div className="flex flex-col items-center">
      {/* Khung cảnh 3D */}
      <div className="card-3d-scene relative shrink-0">
        <div
          ref={cardRef}
          role="region"
          aria-label={`Thẻ 3D tương tác của bộ ${cardName}. Dùng chuột kéo hoặc phím mũi tên để xoay, phím Space hoặc Enter để lật.`}
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          onKeyDown={handleKeyDown}
          className={`card-3d relative aspect-[7/10] w-52 cursor-grab select-none rounded-2xl sm:w-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${
            isDragging ? "is-dragging cursor-grabbing" : ""
          } ${isAutoSpin ? "card-3d-spin" : ""} ${
            isDrawAnimating ? "card-draw-flip-anim" : ""
          } ${showWiggleHint && !isDragging && !isAutoSpin ? "card-wiggle-hint" : ""}`}
        >
          {/* Mặt trước */}
          <div className="card-3d-face absolute inset-0 overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5 dark:ring-white/10">
            <img
              src={frontImage}
              alt={`Mặt trước thẻ bài ${cardName}`}
              className="h-full w-full rounded-2xl object-cover"
              draggable={false}
            />
          </div>

          {/* Mặt sau */}
          <div className="card-3d-face card-3d-face-back absolute inset-0 overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5 dark:ring-white/10">
            <img
              src={backImage}
              alt={`Mặt sau thẻ bài ${cardName}`}
              className="h-full w-full rounded-2xl object-cover"
              draggable={false}
            />
          </div>

          {/* Vệt sáng phản quang tương tác (Specular Sheen) */}
          <div ref={sheenRef} className="card-specular-sheen" aria-hidden="true" />
        </div>

        {/* Huy hiệu gợi ý trực quan (Visual Affordance Badge) */}
        <div className="pointer-events-none mt-3 flex items-center justify-center gap-1.5 text-center text-xs font-medium text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-accent-foreground" aria-hidden="true" />
          <span>Kéo chuột xoay 360° · Nhấp để lật</span>
        </div>
      </div>

      {/* Cụm nút bấm điều khiển tiện ích & trợ năng */}
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <Button
          type="button"
          size="sm"
          variant={faceMode === "front" ? "default" : "outline"}
          className={
            faceMode === "front"
              ? "bg-accent font-semibold text-accent-foreground hover:bg-accent/90"
              : ""
          }
          onClick={() => selectFace("front")}
        >
          Mặt trước
        </Button>
        <Button
          type="button"
          size="sm"
          variant={faceMode === "back" ? "default" : "outline"}
          className={
            faceMode === "back"
              ? "bg-accent font-semibold text-accent-foreground hover:bg-accent/90"
              : ""
          }
          onClick={() => selectFace("back")}
        >
          Mặt sau
        </Button>
        <Button
          type="button"
          size="sm"
          variant={faceMode === "auto" ? "default" : "outline"}
          className={
            faceMode === "auto"
              ? "bg-accent font-semibold text-accent-foreground hover:bg-accent/90"
              : ""
          }
          onClick={toggleAutoSpin}
        >
          <RefreshCw className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
          Xoay tự động
        </Button>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          className="text-muted-foreground hover:text-foreground"
          onClick={resetRotation}
          title="Đặt lại góc xoay ban đầu"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only sm:not-sr-only sm:ml-1 text-xs">Đặt lại</span>
        </Button>
      </div>
    </div>
  );
}
