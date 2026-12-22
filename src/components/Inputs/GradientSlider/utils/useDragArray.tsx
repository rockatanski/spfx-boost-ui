import { useState } from "react";

type ObjectWithId<T> = {
    id: string;
} & T;

export function useDragArray<T>() {

    const [state, setState] = useState({
        array: undefined as ObjectWithId<T>[] | undefined,
        dragId: undefined as string | undefined
    })

    const onDragStart = (array: T[] = [], moveIndex: number) => {

        const arrayWithIds: ObjectWithId<T>[] = array.map((item, index) => ({
            ...item,
            id: `drag-${index}`
        }))

        const dragId = arrayWithIds[moveIndex]?.id;

        setState({
            array: arrayWithIds,
            dragId
        })
    }

    const onDragStop = () => {
        setState({
            array: undefined,
            dragId: undefined
        })
    }

    const getCleanArray = () => {
        if (state.array === undefined) {
            return undefined;
        }

        return state.array.map(item => {
            const { id, ...rest } = item;
            return rest;
        })
    }

    const getItemId = (index: number) => {
        if (state.array === undefined) {
            return undefined;
        }

        return state.array[index]?.id;
    }

    const updateDragArray = (updateFn: (prevArray: ObjectWithId<T>[]) => ObjectWithId<T>[]) => {
        setState(prevState => {
            if (prevState.array === undefined) {
                return prevState;
            }

            const newArray = typeof updateFn === 'function' ? updateFn(prevState.array) : updateFn;
            return {
                ...prevState,
                array: newArray
            }
        })
    }

    return {
        onDragStart,
        onDragStop,
        getCleanArray,
        updateDragArray,
        getItemId,
        dragArray: state.array,
        dragId: state.dragId
    }
}