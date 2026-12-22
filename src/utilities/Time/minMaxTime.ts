export const minMaxTime = (value: number, min: number, max: number): number => {
    let newValue: number
  
    if (value !== undefined) {
      if (min !== undefined && value < min) {
        newValue = min
      } else if (max !== undefined && value > max) {
        newValue = max
      } else {
        newValue = value
      }
    }
  
    return newValue
}