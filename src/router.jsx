import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from './pages/MainLayout';
import Home from './pages/Home.jsx';
import TaskContent from './pages/Tasks.jsx';
import Statistics from './pages/Statistics.jsx';
import About from './pages/About.jsx';
import Settings from './pages/Settings.jsx';


const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: '/tasks',
                element: <TaskContent />,
            },
            {
                path: '/statistics',
                element: <Statistics />,
            },
            {
                path: '/about',
                element: <About />,
            },
            {
                path: '/settings',
                element: <Settings />
            },
        ]
    }
])


export default function App() {
    return (
        <>
            <RouterProvider router={router} />
        </>
    )
}
