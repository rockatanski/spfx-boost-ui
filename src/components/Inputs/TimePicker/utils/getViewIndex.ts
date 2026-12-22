export const getViewIndex = (inputRef: React.RefObject<HTMLInputElement>) => {
    let viewIndex = 0

    const pos = inputRef.current.selectionStart
  
    if (pos >= 0 && pos <= 2) {
      viewIndex = 0
    } else if (pos >= 3 && pos <= 5) {
  
      viewIndex = 1
    } else if (pos >= 6 && pos <= 8) {
  
      viewIndex = 2
    } else if (pos >= 9 && pos <= 11) {
  
      viewIndex = 3
    }
    
    return viewIndex
}