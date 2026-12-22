import React from "react";

export const useEyeDropperApi = () => {
  const [busy, setBusy] = React.useState(false)
  
  const supported = typeof window !== "undefined" && "EyeDropper" in window

  const open = React.useCallback(async () => {
    if (!supported) return null

    try {
      setBusy(true);
      const ed = new (window as any).EyeDropper()
      const { sRGBHex } = await ed.open()
      return sRGBHex
    } catch {
      return null
    } finally {
      setBusy(false)
    }
  }, [supported])

  return { open, supported, busy }
}