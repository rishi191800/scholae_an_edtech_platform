import { Link } from 'react-router-dom'

const CTAButton = ({ text, to, active }) => {
    return (
        <Link to={to} className={`w-fit px-6 py-3 ${active ? "text-richblack-900 bg-yellow-25" : "text-white cursor-pointer bg-richblack-800 border-b border-richblack-300 hover:bg-richblack-900"} rounded-md font-bold hover:scale-95 transition-all duration-200`}>
            <p>{text}</p>
        </Link>
    )
}

export default CTAButton
