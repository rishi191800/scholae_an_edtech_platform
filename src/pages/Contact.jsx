import { Check, MapPin, MessagesSquare, PhoneCall } from "lucide-react"
import { useState } from "react"
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { createContactMessage } from "../services/operations/contactAPI";
import ReviewSlider from '../components/common/ReviewSlider';
import Footer from '../components/common/Footer';

const Contact = () => {

    const [emailCopy, setEmailCopy] = useState(false);
    const { register, handleSubmit, formState: { errors }, reset } = useForm({ defaultValues: { firstName: "", lastName: "", email: "", phone: "", countryCode: "+91", topic: "", message: "" } })
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const { token } = useSelector((state) => state.auth);

    const handleEmailCopy = () => {
        navigator.clipboard.writeText("info@scholae.com");
        setEmailCopy(true);
        setTimeout(() => {
            setEmailCopy(false);
        }, 2000);
        toast.success("Email copied to clipboard");
    }

    const onFormSubmit = async (data) => {
        // console.log("Form data is ", data);
        setLoading(true);
        try {
            const response = await createContactMessage(data, token, dispatch);
            // console.log("create response is ", response);
            if (response) {
                toast.success("Contact created successfully");
            }
        } catch (error) {
            // console.log(error);
            toast.error("Unable to create contact")
        }
        reset();
    }

    return (
        <>
            <div className="flex flex-col gap-14 w-full lg:w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
                {/* top section */}
                <section className="w-full bg-richblack-800 rounded-2xl border border-richblack-700">
                    {/* top part */}
                    <div className="flex flex-col gap-8 p-8 border-b border-richblack-700">
                        {/* response time */}
                        <div className="flex items-center gap-2 bg-caribbeangreen-200/10 border border-caribbeangreen-200/30 rounded-lg px-2 w-fit text-caribbeangreen-200">
                            <span className="w-2 h-2 rounded-full bg-caribbeangreen-200"></span>
                            <p className="flex items-center gap-1">Online • Avg response time &lt; 2 hrs</p>
                        </div>

                        {/* Chat with us */}
                        <div className="flex items-start gap-5">
                            {/* chat logo */}
                            <div className="p-2 text-richblack-400 bg-richblack-900 w-fit rounded-lg border border-richblack-700 hover:bg-yellow-200/10 hover:text-yellow-50 transition-colors duration-200">
                                <MessagesSquare size={20} />
                            </div>
                            {/* text */}
                            <div className="flex flex-col gap-2">
                                <p className="text-richblack-5">Chat with us</p>
                                <p className="text-richblack-400">Our team will get back to you as soon as possible</p>
                                <div className="flex gap-2">
                                    <p className="text-richblack-100 hover:text-yellow-50 transition-colors duration-200 select-none">info@scholae.com</p>
                                    <button onClick={handleEmailCopy} className="text-richblack-300 px-2 text-sm rounded-md bg-richblack-700 flex items-center justify-center gap-1 cursor-pointer hover:bg-caribbeangreen-200/10 hover:text-caribbeangreen-200 transition-colors duration-200"><Check size={15} /> {emailCopy ? "Copied" : "Copy"}</button>
                                </div>
                            </div>
                        </div>

                        {/* Visit us */}
                        <div className="flex items-start gap-5">
                            {/* Map logo */}
                            <div className="p-2 text-richblack-400 bg-richblack-900 w-fit rounded-lg border border-richblack-700 hover:bg-yellow-200/10 hover:text-yellow-50 transition-colors duration-200">
                                <MapPin size={20} />
                            </div>
                            {/* text */}
                            <div className="flex flex-col gap-2">
                                <p className="text-richblack-5">Visit us</p>
                                <p className="text-richblack-400">Come and say hello at our office HQ.</p>
                                <p className="text-richblack-100 select-none">Aashray, 2nd Floor, 1st Building East of Police Station, Mainak Tola, Ward No 9, Mokama, Patna, Bihar - 803302</p>
                            </div>
                        </div>

                        {/* Call us */}
                        <div className="flex items-start gap-5">
                            {/* Phone logo */}
                            <div className="p-2 text-richblack-400 bg-richblack-900 w-fit rounded-lg border border-richblack-700 hover:bg-yellow-200/10 hover:text-yellow-50 transition-colors duration-200">
                                <PhoneCall size={20} />
                            </div>
                            {/* text */}
                            <div className="flex flex-col gap-2">
                                <p className="text-richblack-5">Call us</p>
                                <p className="text-richblack-400">Mon - Fri from 8am to 5pm.</p>
                                <p className="text-richblack-100 select-none hover:text-yellow-50 transition-colors duration-200 cursor-pointer"><a href="tel:+918000000000">+91 8000000000</a></p>
                            </div>
                        </div>
                    </div>

                    {/* bottom part */}
                    <div className="flex flex-col gap-5 p-8">
                        {/* text */}
                        <p className="text-richblack-400 text-sm tracking-wider">CONNECT WITH US</p>
                        {/* social links */}
                        <div className="flex gap-5">
                            <p className="text-richblack-400 hover:text-yellow-50 transition-colors duration-200 cursor-pointer p-2 rounded-lg bg-richblack-900 border border-richblack-700 hover:bg-yellow-200/10 hover:text-yellow-50"><Link to={"https://x.com"} target="_blank"><FaTwitter size={20} /></Link></p>
                            <p className="text-richblack-400 hover:text-yellow-50 transition-colors duration-200 cursor-pointer p-2 rounded-lg bg-richblack-900 border border-richblack-700 hover:bg-yellow-200/10 hover:text-yellow-50"><Link to={"https://facebook.com"} target="_blank"><FaFacebook size={20} /></Link></p>
                            <p className="text-richblack-400 hover:text-yellow-50 transition-colors duration-200 cursor-pointer p-2 rounded-lg bg-richblack-900 border border-richblack-700 hover:bg-yellow-200/10 hover:text-yellow-50"><Link to={"https://instagram.com"} target="_blank"><FaInstagram size={20} /></Link></p>
                            <p className="text-richblack-400 hover:text-yellow-50 transition-colors duration-200 cursor-pointer p-2 rounded-lg bg-richblack-900 border border-richblack-700 hover:bg-yellow-200/10 hover:text-yellow-50"><Link to={"https://youtube.com"} target="_blank"><FaYoutube size={20} /></Link></p>
                        </div>
                    </div>
                </section>

                {/* form section */}
                <section className="flex flex-col items-center gap-5 w-full p-8 rounded-2xl border-2 border-richblack-700">
                    {/* heading */}
                    <div className="flex flex-col gap-1 items-start">
                        <h1 className="text-2xl sm:text-4xl font-bold text-richblack-5 leading-tight tracking-tight">Got an Idea? We've got the skills. Let's team up</h1>
                        <p className="text-richblack-400 text-sm tracking-wider">Tell us more about yourself and what you've got in mind.</p>
                    </div>

                    {/* form */}
                    <form onSubmit={handleSubmit(onFormSubmit)} className="flex flex-col gap-5 w-full">
                        {/* first name and last name */}
                        <div className="flex flex-col md:flex-row gap-5">
                            {/* first name */}
                            <div className="flex flex-col gap-2 w-full">
                                <label htmlFor="firstName" className="text-richblack-5">First Name <sup className="text-pink-200">*</sup></label>
                                <input type="text" name="firstName" id="firstName" placeholder="Enter Your First Name" className="bg-richblack-800 border border-richblack-600 rounded-lg px-4 py-2 text-richblack-100 placeholder:text-richblack-500 focus:outline-none focus:border-yellow-50 focus:ring-1 focus:ring-yellow-50" {...register("firstName", { required: "First name is required" })} />
                                {
                                    errors.firstName && <p className="text-pink-200 text-xs">{errors.firstName.message}</p>
                                }
                            </div>
                            {/* last name */}
                            <div className="flex flex-col gap-2 w-full">
                                <label htmlFor="lastName" className="text-richblack-5">Last Name <sup className="text-pink-200">*</sup></label>
                                <input type="text" name="lastName" id="lastName" placeholder="Enter Your Last Name" className="bg-richblack-800 border border-richblack-600 rounded-lg px-4 py-2 text-richblack-100 placeholder:text-richblack-500 focus:outline-none focus:border-yellow-50 focus:ring-1 focus:ring-yellow-50" {...register("lastName", { required: "Last name is required" })} />
                                {
                                    errors.lastName && <p className="text-pink-200 text-xs">{errors.lastName.message}</p>
                                }
                            </div>
                        </div>
                        {/* email */}
                        <div className="flex flex-col gap-2 w-full">
                            <label htmlFor="email" className="text-richblack-5">Email Address <sup className="text-pink-200">*</sup></label>
                            <input type="text" name="email" id="email" placeholder="Enter Your Email Id" className="bg-richblack-800 border border-richblack-600 rounded-lg px-4 py-2 text-richblack-100 placeholder:text-richblack-500 focus:outline-none focus:border-yellow-50 focus:ring-1 focus:ring-yellow-50" {...register("email", { required: "Email is required" })} />
                            {
                                errors.email && <p className="text-pink-200 text-xs">{errors.email.message}</p>
                            }
                        </div>
                        {/* phone */}
                        <div className="flex gap-3">
                            {/* phone number */}
                            <div className="flex flex-col gap-2 w-full">
                                <label htmlFor="phone" className="text-richblack-5">Phone Number <sup className="text-pink-200">*</sup></label>
                                <div className="flex items-center gap-4">
                                    {/* country code */}
                                    <select name="countryCode" id="countryCode" className="bg-richblack-800 border border-richblack-600 rounded-lg px-4 py-2 text-richblack-100 placeholder:text-richblack-500 focus:outline-none focus:border-yellow-50 focus:ring-1 focus:ring-yellow-50" {...register("countryCode", { required: "Country code is required" })}>
                                        <option value="+91">+91</option>
                                        {/* <option value="+1">+1</option>
                                    <option value="+44">+44</option> */}
                                    </select>
                                    {/* phone input */}
                                    <input type="tel" name="phone" id="phone" placeholder="Enter Your Phone Number" className="bg-richblack-800 border border-richblack-600 rounded-lg px-4 py-2 text-richblack-100 placeholder:text-richblack-500 focus:outline-none focus:border-yellow-50 focus:ring-1 focus:ring-yellow-50 w-full" {...register("phone", { required: "Phone number is required" })} />
                                    {
                                        errors.phone && <p className="text-pink-200 text-xs">{errors.phone.message}</p>
                                    }
                                </div>
                            </div>
                        </div>
                        {/* topic / category */}
                        <div className="flex flex-col gap-2 w-full">
                            <label htmlFor="topic" className="text-richblack-5">Topic / Category <sup className="text-pink-200">*</sup></label>
                            <select name="topic" id="topic" className="bg-richblack-800 border border-richblack-600 rounded-lg px-4 py-3 text-richblack-100 placeholder:text-richblack-500 focus:outline-none focus:border-yellow-50 focus:ring-1 focus:ring-yellow-50" {...register("topic", { required: "Topic is required" })}>
                                <option value="" disabled>Please Select Topic</option>
                                <option value="General Inquiry">General Inquiry</option>
                                <option value="Course & Enrollment">Course & Enrollment</option>
                                <option value="Technical Support">Technical Support</option>
                                <option value="Billing & Refunds">Billing & Refunds</option>
                                <option value="Become an Instructor">Become an Instructor</option>
                            </select>
                            {
                                errors.topic && <p className="text-pink-200 text-xs">{errors.topic.message}</p>
                            }
                        </div>
                        {/* message */}
                        <div className="flex flex-col gap-2 w-full">
                            <label htmlFor="message" className="text-richblack-5">Message <sup className="text-pink-200">*</sup></label>
                            <textarea rows={5} name="message" id="message" placeholder="Enter Your Message" className="bg-richblack-800 border border-richblack-600 rounded-lg px-4 py-2 text-richblack-100 placeholder:text-richblack-500 focus:outline-none focus:border-yellow-50 focus:ring-1 focus:ring-yellow-50" {...register("message", { required: "Message is required" })} />
                            {
                                errors.message && <p className="text-pink-200 text-xs">{errors.message.message}</p>
                            }
                        </div>
                        {/* submit button */}
                        <button disabled={loading} className="bg-yellow-50 py-3 font-semibold rounded-lg mt-2 hover:bg-yellow-100 transition-colors duration-200 cursor-pointer">Send Message</button>
                    </form>
                </section>

                {/* rating and review */}
                <ReviewSlider />

            </div>
            {/* Footer */}
            <Footer />
        </>
    )
}

export default Contact