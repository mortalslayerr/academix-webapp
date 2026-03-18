
import { deleteCookie } from '../../helper/utils'
import toast from 'react-hot-toast'
import { authAxios } from '../config/authAxios'

export const logout = async() => {
    deleteCookie("ACCESS_TOKEN")
    toast.success("Logout successfully")
    window.location.href = "/login"
}