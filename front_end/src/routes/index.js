import Attendance from "../pages/Attendance/Attendance";
import HomePage from "../pages/HomePage/HomePage";
import Register from "../pages/Register/Register";
import Report from "../pages/Report/Report";

export const routes=[
    {
        path:"/",
        page: HomePage,
        isShowHeader: true,
    },
    {
        path:"/register",
        page: Register,
        isShowHeader: true,
    },
    {
        path:"/statistic",
        page: Report,
        isShowHeader: true
    },
    {
        path:"/attendance",
        page: Attendance,
        isShowHeader:true
    }
]