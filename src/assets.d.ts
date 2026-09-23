declare module "*.asset.json" {
  const asset: { url: string } & Record<string, unknown>;
  export default asset;
}
