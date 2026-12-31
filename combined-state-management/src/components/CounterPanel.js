import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "../redux/actions";
import Card from "./Card";

// Uses Redux only
export default function CounterPanel() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <Card title="Counter (Redux)">
      <p>Count: <strong>{count}</strong></p>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
    </Card>
  );
}
