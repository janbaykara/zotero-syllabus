/**
 * Preact hook: standalone draggable for zotero-dnd (e.g. edge-drawing ports).
 */

import { useEffect, useRef, useState } from "preact/hooks";
import type { RefCallback } from "preact";
import type { Data, Type, UniqueIdentifier } from "@dnd-kit/abstract";
import { ChromeDraggable } from "../entities";
import { useDndManager } from "./useManager";

export type UseDraggableInput<T extends Data = Data> = {
  id: UniqueIdentifier;
  type?: Type;
  data?: T;
  disabled?: boolean;
  element?: Element | null;
};

export type UseDraggableReturn = {
  ref: RefCallback<Element>;
  isDragging: boolean;
};

export function useDraggable<T extends Data = Data>(
  input: UseDraggableInput<T>,
): UseDraggableReturn {
  const manager = useDndManager();
  const draggableRef = useRef<ChromeDraggable<T> | null>(null);

  if (!draggableRef.current) {
    draggableRef.current = new ChromeDraggable<T>(
      {
        id: input.id,
        type: input.type,
        data: input.data,
        disabled: input.disabled,
        element: input.element ?? undefined,
      },
      manager,
    );
  }

  const draggable = draggableRef.current;

  if (draggable.id !== input.id) {
    draggable.id = input.id;
  }
  if (input.type !== undefined && draggable.type !== input.type) {
    draggable.type = input.type;
  }
  const disabled = Boolean(input.disabled);
  if (draggable.disabled !== disabled) {
    draggable.disabled = disabled;
  }
  if (input.data) {
    draggable.data = {
      ...(input.data as object),
      element: draggable.element,
      handle: draggable.handle,
    } as unknown as T;
  }

  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    draggable.register();
    return () => {
      draggable.destroy();
    };
  }, [manager, draggable]);

  useEffect(() => {
    const sync = () => {
      setIsDragging(manager.dragOperation.source?.id === draggable.id);
    };
    sync();
    const stops = [
      manager.monitor.addEventListener("dragstart", sync),
      manager.monitor.addEventListener("dragend", () => setIsDragging(false)),
    ];
    return () => {
      for (const stop of stops) {
        stop();
      }
    };
  }, [manager, draggable]);

  const refStable = useRef<RefCallback<Element>>((node) => {
    const instance = draggableRef.current;
    if (!instance) {
      return;
    }
    if (
      !node &&
      instance.element?.isConnected &&
      !manager.dragOperation.status.idle
    ) {
      return;
    }
    instance.setElement(node ?? undefined);
    instance.setHandle(node ?? undefined);
  });

  return {
    ref: refStable.current,
    isDragging,
  };
}
