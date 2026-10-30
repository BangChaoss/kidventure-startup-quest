import { useState, useRef, useEffect, useCallback } from "react";
import { Sparkles } from "lucide-react";

export interface InteractiveCard3DProps {
  frontImage: string;
  backImage: string;
  cardName: string;
  accentColor?: string;
  categoryKey: string;
}

export function InteractiveCard3D({
  frontImage,
  backImage,
  cardName,
  categoryKey,
}: InteractiveCard3DProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isDrawAnimating, setIsDrawAnimating] = useState(false);

  // Lưu trữ góc xoay thực tế
  const rotationRef = useRef({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Quản lý trạng thái tự động xoay và thời gian nhàn rỗi (idle)
  const isInteractingRef = useRef(false);
  const isAutoSpinningRef = useRef(true);
  const resumeTimerRef = useRef<NodeJS.Timeout | null>(null);
  const transitionTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Theo dõi thao tác pointer
  const pointerStartRef = useRef<{
    x: number;
    y: number;
    rotX: number;
    rotY: number;
    time: number;
  } | null>(null);

  // Áp dụng transform trực tiếp lên DOM
  const applyTransform = useCallback((rotX: number, rotY: number) => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  }, []);

  // Vòng lặp xoay tự động mượt mà liên tục (Continuous Auto-Spin Loop)
  useEffect(() => {
    let lastTimestamp = performance.now();

    const loop = (timestamp: number) => {
      const dt = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      if (isAutoSpinningRef.current && !isInteractingRef.current) {
        if (cardRef.current && cardRef.current.style.transition !== "none") {
          cardRef.current.style.transition = "none";
        }

        // Tốc độ xoay: ~42 độ/giây (rất mượt mà, dễ quan sát cả hai mặt)
        const speed = 0.042 * dt;
        rotationRef.current.y = (rotationRef.current.y + speed) % 360;

        // Dần đưa góc X về phẳng (0 độ)
        rotationRef.current.x += (0 - rotationRef.current.x) * 0.05;

        applyTransform(rotationRef.current.x, rotationRef.current.y);
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [applyTransform]);

  // Hẹn giờ tiếp tục tự động xoay sau 1s không tương tác
  const scheduleResumeAutoSpin = useCallback(() => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);

    resumeTimerRef.current = setTimeout(() => {
      isInteractingRef.current = false;
      isAutoSpinningRef.current = true;
    }, 1000);
  }, []);

  // Tạm dừng tự động xoay ngay khi người dùng tương tác
  const pauseAutoSpin = useCallback(() => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    isInteractingRef.current = true;
    isAutoSpinningRef.current = false;
  }, []);

  // Kích hoạt transition mượt mà trong thời gian ngắn (ví dụ lật thẻ, snap)
  const applyWithTransition = useCallback(
    (rotX: number, rotY: number, durationMs = 500) => {
      if (!cardRef.current) return;
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);

      cardRef.current.style.transition = `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`;
      applyTransform(rotX, rotY);

      transitionTimerRef.current = setTimeout(() => {
        if (cardRef.current) {
          cardRef.current.style.transition = "none";
        }
      }, durationMs);
    },
    [applyTransform],
  );

  // Khi đổi category -> Kích hoạt animation rút & lật lá bài mới
  useEffect(() => {
    setIsDrawAnimating(true);
    pauseAutoSpin();
    rotationRef.current = { x: 0, y: 0 };
    if (cardRef.current) {
      cardRef.current.style.transition = "none";
    }
    applyTransform(0, 0);

    const timer = setTimeout(() => {
      setIsDrawAnimating(false);
      scheduleResumeAutoSpin();
    }, 700);

    return () => clearTimeout(timer);
  }, [categoryKey, applyTransform, pauseAutoSpin, scheduleResumeAutoSpin]);

  // Bắt đầu chạm / nhấp chuột
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    pauseAutoSpin();
    setIsDragging(true);

    if (cardRef.current) {
      cardRef.current.style.transition = "none";
    }

    pointerStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rotX: rotationRef.current.x,
      rotY: rotationRef.current.y,
      time: performance.now(),
    };
  };

  // Di chuyển chuột / kéo thẻ
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.clientX;
    const clientY = e.clientY;

    const normX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const normY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

    if (sheenRef.current) {
      sheenRef.current.style.setProperty("--sheen-x", `${normX * 100}%`);
      sheenRef.current.style.setProperty("--sheen-y", `${normY * 100}%`);
      sheenRef.current.style.opacity = isDragging ? "0.6" : "0.35";
    }

    // Đang kéo thẻ (Drag)
    if (isDragging && pointerStartRef.current) {
      pauseAutoSpin();
      const deltaX = clientX - pointerStartRef.current.x;
      const deltaY = clientY - pointerStartRef.current.y;

      const sensitivity = 0.55;
      const nextY = pointerStartRef.current.rotY + deltaX * sensitivity;
      const rawX = pointerStartRef.current.rotX - deltaY * sensitivity;
      const clampedX = Math.max(-35, Math.min(35, rawX));

      rotationRef.current = { x: clampedX, y: nextY };
      applyTransform(clampedX, nextY);
      return;
    }

    // Hover nghiêng nhẹ (Tilt Parallax)
    if (!isDragging && !isDrawAnimating) {
      pauseAutoSpin();
      scheduleResumeAutoSpin();
      const tiltX = (0.5 - normY) * 14;
      const tiltY = (normX - 0.5) * 14;
      applyTransform(rotationRef.current.x + tiltX, rotationRef.current.y + tiltY);
    }
  };

  // Buông chuột / kết thúc kéo
  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // bỏ qua
    }

    if (!pointerStartRef.current) {
      setIsDragging(false);
      scheduleResumeAutoSpin();
      return;
    }

    const start = pointerStartRef.current;
    const duration = performance.now() - start.time;
    const distance = Math.hypot(e.clientX - start.x, e.clientY - start.y);

    setIsDragging(false);
    pointerStartRef.current = null;

    // Nhấp nhanh (< 260ms & dịch chuyển < 6px) -> Lật mặt 180°
    if (duration < 260 && distance < 6) {
      handleFlipQuick();
      scheduleResumeAutoSpin();
      return;
    }

    // Snap-to-face nhẹ nhàng
    const normY = ((rotationRef.current.y % 360) + 360) % 360;
    let targetY = rotationRef.current.y;

    if (normY < 40 || normY > 320) {
      targetY = Math.round(rotationRef.current.y / 360) * 360;
    } else if (normY > 140 && normY < 220) {
      targetY = Math.round((rotationRef.current.y - 180) / 360) * 360 + 180;
    }

    rotationRef.current = { x: 0, y: targetY };
    applyWithTransition(0, targetY, 400);

    // Kích hoạt đếm ngược 1s để tự xoay tiếp
    scheduleResumeAutoSpin();
  };

  const handlePointerLeave = () => {
    if (!isDragging && !isDrawAnimating) {
      applyWithTransition(rotationRef.current.x, rotationRef.current.y, 300);
      if (sheenRef.current) {
        sheenRef.current.style.opacity = "0";
      }
      scheduleResumeAutoSpin();
    }
  };

  // Lật nhanh mặt trước/sau
  const handleFlipQuick = () => {
    const currentY = rotationRef.current.y;
    const norm = ((currentY % 360) + 360) % 360;
    const isShowingFront = norm < 90 || norm > 270;

    const targetY = isShowingFront
      ? Math.round(currentY / 360) * 360 + 180
      : Math.round((currentY - 180) / 360) * 360 + 360;

    rotationRef.current = { x: 0, y: targetY };
    applyWithTransition(0, targetY, 500);
  };

  // Điều khiển bàn phím (WCAG 2.1.1)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    pauseAutoSpin();
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      handleFlipQuick();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      rotationRef.current.y -= 15;
      applyWithTransition(rotationRef.current.x, rotationRef.current.y, 250);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      rotationRef.current.y += 15;
      applyWithTransition(rotationRef.current.x, rotationRef.current.y, 250);
    }
    scheduleResumeAutoSpin();
  };

  return (
    <div className="flex flex-col items-center">
      {/* Khung cảnh 3D */}
      <div className="card-3d-scene relative shrink-0">
        <div
          ref={cardRef}
          role="region"
          aria-label={`Thẻ 3D tương tác của bộ ${cardName}. Dùng chuột kéo để xoay 360 độ, nhấp để lật hai mặt.`}
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          onKeyDown={handleKeyDown}
          className={`card-3d relative aspect-[7/10] w-52 cursor-grab select-none rounded-2xl sm:w-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${
            isDragging ? "is-dragging cursor-grabbing" : ""
          } ${isDrawAnimating ? "card-draw-flip-anim" : ""}`}
        >
          {/* Mặt trước */}
          <div className="card-3d-face absolute inset-0 overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5 dark:ring-white/10 bg-card">
            <img
              src={frontImage}
              alt={`Mặt trước thẻ bài ${cardName}`}
              className="h-full w-full rounded-2xl object-cover"
              draggable={false}
              loading="eager"
            />
          </div>

          {/* Mặt sau */}
          <div className="card-3d-face card-3d-face-back absolute inset-0 overflow-hidden rounded-2xl shadow-xl ring-1 ring-black/5 dark:ring-white/10 bg-card">
            <img
              src={backImage}
              alt={`Mặt sau thẻ bài ${cardName}`}
              className="h-full w-full rounded-2xl object-cover"
              draggable={false}
              loading="eager"
            />
          </div>

          {/* Vệt sáng phản quang tương tác (Specular Sheen) */}
          <div ref={sheenRef} className="card-specular-sheen" aria-hidden="true" />
        </div>

        {/* Huy hiệu gợi ý trực quan */}
        <div className="pointer-events-none mt-3.5 flex items-center justify-center gap-1.5 text-center text-xs font-medium text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-accent-foreground" aria-hidden="true" />
          <span>Kéo chuột xoay 360° · Nhấp để lật</span>
        </div>
      </div>
    </div>
  );
}
