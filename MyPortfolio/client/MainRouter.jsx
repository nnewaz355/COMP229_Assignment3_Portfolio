import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './core/Home'
import PrivateRoute from './lib/PrivateRoute.jsx'
import Menu from './core/Menu.jsx'

// Routes will be lazily loaded when the user navigates to them. This helps reduce the initial load time of the application by splitting the code into smaller chunks that are loaded on demand. This will improve the performance of the application, especially for users with slower internet connections or devices. The Suspense component is used to display a fallback UI (in this case, a loading message) while the lazy-loaded components are being fetched and rendered. This ensures that the user has a smooth experience while navigating through the application.
const About = lazy(() => import('./src/about'))
const Contact = lazy(() => import('./src/contact'))
const Education = lazy(() => import('./src/education'))
const Project = lazy(() => import('./src/project'))
const Service = lazy(() => import('./src/service'))
const Users = lazy(() => import('./user/Users.jsx'))
const Signup = lazy(() => import('./user/Signup.jsx'))
const Signin = lazy(() => import('./lib/Signin.jsx'))
const EditProfile = lazy(() => import('./user/EditProfile.jsx'))
const Profile = lazy(() => import('./user/Profile.jsx'))

function MainRouter() {
    return (
        <div>
            <Menu />

            <Suspense fallback={<div role="status">Loading page...</div>}>
                <Routes>
                    <Route exact path="/" element={<Home />} />
                    <Route exact path="/about" element={<About />} />
                    <Route exact path="/education" element={<Education />} />
                    <Route exact path="/project" element={<Project />} />
                    <Route exact path="/contact" element={<Contact />} />
                    <Route exact path="/service" element={<Service />} />
                    <Route path="/users" element={<Users />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/signin" element={<Signin />} />
                    <Route
                        path="/user/edit/:userId"
                        element={
                            <PrivateRoute>
                                <EditProfile />
                            </PrivateRoute>
                        }
                    />
                    <Route path="/user/:userId" element={<Profile />} />
                </Routes>
            </Suspense>
        </div>
    )
}
export default MainRouter
