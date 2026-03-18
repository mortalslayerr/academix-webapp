import './App.css'
import {Toaster} from "react-hot-toast";
import {AppRoutes} from "./routes/AppRoutes.jsx";
import 'remixicon/fonts/remixicon.css'

function App() {
  return (
    <div className={"m-0"}>
        <AppRoutes />
        <Toaster
          toastOptions={{
            style: {
              width: '300px', 
            },
          }}
        />
    </div>
  )
}

export default App
