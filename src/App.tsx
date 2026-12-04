import { useData, useDispatch } from './store/hooks';

export default function App() {
  const data = useData();
  const dispatch = useDispatch();

  return (
    <div>
      <button
        onClick={() =>
          dispatch({
            type: 'category/add',
            payload: {
              id: crypto.randomUUID(),
              name: 'Work',
              color: '#6366f1',
              now: Date.now(),
            },
          })
        }
      >
        Add category
      </button>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
