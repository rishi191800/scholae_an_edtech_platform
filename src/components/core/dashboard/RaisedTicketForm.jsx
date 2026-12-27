import { X } from "lucide-react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast";
import { createQuery, updateQuery } from "../../../services/operations/profileAPI";
import { useSelector } from "react-redux";

const RaisedTicketForm = ({ setOpenQuery, editQuery, queryId }) => {

    const { register, handleSubmit, reset, formState: { errors } } = useForm({ defaultValues: { title: "", query: "" } });
    const { token } = useSelector((state) => state.auth);

    const onSubmit = async (data) => {
        if (editQuery) {
            try {
                const response = await updateQuery({ queryId: queryId, ...data }, token);
                // console.log("Update query api response is ", response);
                if (response.success) {
                    reset();
                    setOpenQuery(false);
                }
            } catch (error) {
                // console.log(error);
                toast.error("Unable to update query")
            }
        }
        else {
            try {
                const response = await createQuery(data, token);
                // console.log("Create query api response is ", response);
                if (response.success) {
                    reset();
                    setOpenQuery(false);
                }
            } catch (error) {
                // console.log(error);
                toast.error("Unable to create query")
            }
        }
    }

    return (
        <div className="text-richblack-5 w-full h-full flex items-center justify-center inset-0 absolute top-0 bottom-0 right-0 left-0 bg-transparent z-10">
            {/* form section starts here */}
            <section className="flex flex-col gap-5 max-w-[calc(50%-10rem)] w-[50vw] bg-richblack-800 border border-richblack-700 rounded-lg p-4">
                {/* heading */}
                <div className="flex items-center justify-between">
                    <h1 className="text-lg">Post a ticket</h1>
                    <button onClick={() => setOpenQuery(false)} className="text-yellow-50 bg-yellow-100/20 p-1 rounded-lg hover:text-pink-200 hover:bg-pink-200/20 cursor-pointer transition-all duration-200"><X size={20} /></button>
                </div>
                {/* form section */}
                <form className="flex flex-col gap-2" onSubmit={handleSubmit(onSubmit)}>
                    {/* title */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="title">Title <sup className="text-pink-200">*</sup></label>
                        <input type="text" {...register("title", { required: true })} name="title" id="title" placeholder="Enter the title" className="w-full bg-richblack-900 border border-richblack-700 rounded-lg px-4 py-2 focus:outline-none focus:border-yellow-50" />
                        {
                            errors.title && <span className="text-pink-200 text-sm">Please enter the title</span>
                        }
                    </div>
                    {/* query */}
                    <div className="flex flex-col gap-2">
                        <label htmlFor="query">Query <sup className="text-pink-200">*</sup></label>
                        <textarea name="query" id="query" {...register("query", { required: true })} placeholder="Enter the query" rows={5} className="w-full bg-richblack-900 border border-richblack-700 rounded-lg px-4 py-2 focus:outline-none focus:border-yellow-50 resize-none" />
                        {
                            errors.query && <span className="text-pink-200 text-sm">Please enter the query</span>
                        }
                    </div>
                    {/* submit button */}
                    <div className="flex justify-end mt-2">
                        <button type="submit" className="bg-yellow-50 text-richblack-900 px-4 py-2 rounded-lg text-md hover:bg-yellow-100 transition-all duration-200 cursor-pointer">Submit</button>
                    </div>
                </form>
            </section>
        </div>
    )
}

export default RaisedTicketForm