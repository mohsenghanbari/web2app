import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

function Router() {
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />
  }
])


    return ( 
        <RouterProvider router={router}/> 
    );
}

export default Router;