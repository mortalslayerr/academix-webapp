import { Route, Routes } from "react-router-dom";
import {Courses} from "../app/Professor/Courses.jsx";
import {StudentDetailPage} from "../app/Professor/StudentDetailPage.jsx";
import {GenericStatusCard} from "../app/components/card_components/GenericStatusCard.jsx";
import { LoginPage } from "../app/auth/login/LoginPage";
import { ForgotPasswordPage } from "../app/auth/login/ForgotPasswordPage";
import { AssignmentPage } from "../app/assignments/AssignmentPage";
import { AssinmentSubmissionPage } from "../app/assignments/AssinmentSubmissionPage";
import { VerifyOTP } from "../app/auth/login/VerifyOTP";
import { ResetPassword } from "../app/auth/login/ResetPasswordPage";
import {ProfileInfo} from "../app/profile/ProfileInfo.jsx"
import { CourseCreationPage } from "../app/courses/professor/CourseCreationPage.jsx";
import { HomePage } from "../app/home/HomePage.jsx";
import { ProtectedRoute } from "./ProtectedRoute.jsx";
import { Layout } from "../app/components/Layout.jsx"





import { DiscussionPage } from "../app/discussion/DiscussionPage.jsx";
import { DiscussionDetailPage } from "../app/discussion/DiscussionDetailPage.jsx";
import { StudentCourses } from "../app/Student/StudentCourses.jsx";
import { QuizDetailPage } from "../app/Student/course_detail_page/QuizDetailPage.jsx";
import { StudentCourseDetailPage } from "../app/Student/course_detail_page/StudentCourseDetailPage.jsx";
import { SyllabusPage } from "../app/Student/course_detail_page/SyllabusPage.jsx";
import { AnnouncementPage } from "../app/Student/course_detail_page/AnnouncementPage.jsx";
import { QuizPage } from "../app/Student/course_detail_page/QuizPage.jsx";

export const AppRoutes = () => {
    return (
        <Routes>
            <Route path='/login'  element={<LoginPage/>}/>
            <Route path="/password/reset" element={<ForgotPasswordPage/>}/>
            <Route path="/forgot-password" element={<ForgotPasswordPage/>}/>
            <Route path="/verify-otp" element={<VerifyOTP/>}/>
            <Route path="/reset-password" element={<ResetPassword/>}/>




            <Route element={<Layout />}>
                <Route path="/dashboard" element={<ProtectedRoute component={<HomePage/>} />}/>
                <Route path="/assignments" element={<ProtectedRoute component={<AssignmentPage/>} />}/>
                <Route path="/assignments/:id" element={<ProtectedRoute component={<AssinmentSubmissionPage/>} />}/>
                <Route path="/courses" element={<ProtectedRoute component={<Courses/>} />}/>
                <Route path="/professor/1/courses/new" element={<ProtectedRoute component={<CourseCreationPage/>} />}/>
                <Route path="/profile-info" element={<ProtectedRoute component={<ProfileInfo /> } />}/>
                <Route path="professor/1/courses/1/students" element={<ProtectedRoute component={<StudentDetailPage/>} />}/>
                 <Route path="*"
                   element={<ProtectedRoute component={
                       <GenericStatusCard status_code={"404"} message={"Page not found"} image={"404-not-found.png"} icon_classes={"ri-error-warning-line"}/>}
                />}/>
                <Route path="student/1/courses" element={<ProtectedRoute component={<StudentCourses/>}/>}/>
                {/* <Route path="/student/1/courses/:id/quiz/:id}" element={<ProtectedRoute component={<QuizDetailPage/>}></ProtectedRoute>}></Route> */}


                <Route path="student/1/courses/:id">
                    <Route element={<StudentCourseDetailPage />}>
                        <Route index element={<SyllabusPage />} />

                        <Route index path="syllabus" element={<SyllabusPage/>}></Route>
                        <Route path="assignments" element={<AssignmentPage />} />
                        <Route path="quiz" element={<QuizPage />} />
                        <Route path="announcement" element={<AnnouncementPage />} />
                    </Route>

                    <Route path="assignments/:id" element={<AssinmentSubmissionPage />} />
                    <Route path="quiz/:id" element={<QuizDetailPage />} />
                </Route>
                
                <Route path="/discussions" element={<ProtectedRoute component={<DiscussionPage/>}/> }/>
                <Route path="/discussion/detail" element={<ProtectedRoute component={<DiscussionDetailPage />} />}/>
            </Route>
        </Routes>
    )
}