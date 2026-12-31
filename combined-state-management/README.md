# Combined State Management

A React app that uses the Context API and Redux together (SED-312, Lab 3, Tasks 4 and 5).

## How to run

    npm install
    npm start

## How it works

| State   | Managed by  | File                      |
| ------- | ----------- | ------------------------- |
| User    | Context API | src/context/UserContext.js |
| Theme   | Context API | src/context/ThemeContext.js |
| Counter | Redux       | src/redux/                 |

- `UserPanel` reads and changes the user with `useContext`.
- `CounterPanel` reads the count with `useSelector` and changes it with `useDispatch`.
- `Summary` reads both, which shows that the two approaches work side by side.
- `Card` is a reusable box that takes its title and content as props.
