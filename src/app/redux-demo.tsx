"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  increment,
  decrement,
  reset,
  incrementAsync,
} from "@/store/features/counter/counterSlice";
import { Button } from "@/components/ui/Button";

export default function CounterClient() {
  const count = useAppSelector((state) => state.counter.value);
  const status = useAppSelector((state) => state.counter.status);
  const dispatch = useAppDispatch();

  return (
    <div className="space-y-4">
      <div className="text-xl">Counter: {count}</div>
      <div className="text-sm text-gray-500">Status: {status}</div>

      <div className="flex gap-4">
        <Button onClick={() => dispatch(increment())} variant="primary">
          Increment
        </Button>
        <Button onClick={() => dispatch(decrement())} variant="secondary">
          Decrement
        </Button>
        <Button onClick={() => dispatch(reset())} variant="danger">
          Reset
        </Button>
        <Button
          onClick={() => dispatch(incrementAsync(5))}
          className="bg-blue-500 text-white"
        >
          Increment Async (+5)
        </Button>
      </div>
    </div>
  );
}
