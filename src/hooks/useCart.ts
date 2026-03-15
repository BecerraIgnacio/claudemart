"use client";

import { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import {
  getCart,
  addToCart as add,
  removeFromCart as remove,
  clearCart as clear,
  isInCart,
} from "@/lib/cart";

let listeners: (() => void)[] = [];

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

let snapshot: string[] = [];

function getSnapshot() {
  return snapshot;
}

function getServerSnapshot() {
  return [] as string[];
}

function refreshSnapshot() {
  snapshot = getCart();
}

export function useCart() {
  // Initialize snapshot on mount
  useEffect(() => {
    refreshSnapshot();
    emitChange();
  }, []);

  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const addToCart = useCallback((name: string) => {
    add(name);
    refreshSnapshot();
    emitChange();
  }, []);

  const removeFromCart = useCallback((name: string) => {
    remove(name);
    refreshSnapshot();
    emitChange();
  }, []);

  const clearCart = useCallback(() => {
    clear();
    refreshSnapshot();
    emitChange();
  }, []);

  const toggleCart = useCallback((name: string) => {
    if (isInCart(name)) {
      remove(name);
    } else {
      add(name);
    }
    refreshSnapshot();
    emitChange();
  }, []);

  return {
    items,
    addToCart,
    removeFromCart,
    clearCart,
    toggleCart,
    isInCart: (name: string) => items.includes(name),
    count: items.length,
  };
}
