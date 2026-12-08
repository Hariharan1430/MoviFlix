import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import LoginScreen from './Components/loginScreen';
import BrowsePage from './Components/Browse';
import appstore from './utilis/appstore';
import { Provider } from 'react-redux';
import RootLayout from './Components/RootLayout';

const approuter = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <LoginScreen />,
      },
      {
        path: "/browse",
        element: <BrowsePage />,
      },
    ],
  },
]);

function App() {

 
 
  return (

    <>
    <Provider store={appstore}>
    <RouterProvider router={approuter}/>
    </Provider>
    </>
  );
}

export default App;
