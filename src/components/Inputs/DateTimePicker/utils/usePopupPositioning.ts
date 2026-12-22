
import { PositioningShorthand } from '@fluentui/react-components';
import { usePositioning, resolvePositioningShorthand } from '@fluentui/react-positioning'

interface PopupPositioningReturn {
    targetRef: React.MutableRefObject<HTMLElement>,
    containerRef: React.MutableRefObject<HTMLDivElement>
}

export function usePopupPositioning(positioning: PositioningShorthand): PopupPositioningReturn {
  
    const popupOptions = {
      position: 'below' as const,
      align: 'start' as const,
      ...resolvePositioningShorthand(positioning),
    };
  
    const { targetRef, containerRef } = usePositioning(popupOptions);
  
    return {targetRef, containerRef}
}