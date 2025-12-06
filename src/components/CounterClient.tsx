"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  increment,
  decrement,
  reset,
} from "@/store/features/counter/counterSlice";

export default function CounterClient() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div className="space-y-4">
      <div className="text-4xl font-bold text-center">{count}</div>
      <div className="flex gap-4 justify-center">
        <button
          onClick={() => dispatch(decrement())}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Decrement
        </button>
        <button
          onClick={() => dispatch(reset())}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Reset
        </button>
        <button
          onClick={() => dispatch(increment())}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Increment
        </button>
      </div>
    </div>
  );
}
