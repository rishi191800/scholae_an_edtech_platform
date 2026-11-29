import { useEffect, useState } from "react";
import { MdClose } from "react-icons/md";
import { useSelector } from "react-redux";

const CustomTagComponent = ({ label, name, placeholder, register, errors, setValue, getValues }) => {

    const { editCourse, course } = useSelector((state) => state.course);
    // Setting up state for managing tag array
    const [tags, setTags] = useState([]);

    useEffect(() => {
        if (editCourse) {
            setTags(course?.tag || []);
        }
        register(name, { required: true, validate: (value) => value.length > 0 })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        setValue(name, tags);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tags])

    const handleKeyDown = (event) => {
        // if user press enter or ,
        if(event.key  === "Enter" || event.key === ','){
            event.preventDefault();
            // Get the input value and remove any leading/trailing spaces
            const tagValue = event.target.value.trim();
            // Check if the input value exists and is not already in the tags array
            if(tagValue && !tags.includes(tagValue)){
                // add thae tagValue to the array
                const newTagValue = [...tags, tagValue];
                setTags(newTagValue);
                event.target.value = "";
            }
        }
    }

    const handleDeleteTag = (tagIndex) => {
        const filterTagValue = tags.filter((_, index) => index !== tagIndex)
        setTags(filterTagValue);
    }


    return (
        <div className="flex flex-col space-y-2">
            {/* Render the label for the input */}
            <label className="text-sm text-richblack-5" htmlFor={name}>{label} <sup className="text-pink-200">*</sup></label>

            {/* Render the tags and input */}
            <div className="flex w-full flex-wrap gap-y-2">
                {
                    tags?.map((tag, index) => (
                        <div key={index} className="m-1 flex items-center rounded-full bg-yellow-400 px-2 py-1 text-sm text-richblack-5">
                            {tag}
                            <button type="button" className="ml-2 focus:outline-none cursor-pointer" onClick={() => handleDeleteTag(index)}>
                                <MdClose className="text-sm" />
                            </button>
                        </div>
                    ))
                }

                <input type="text" id={name} name = {name} placeholder={placeholder} onKeyDown={handleKeyDown} className="form-style w-full" />
            </div>

            {
                errors[name] && (<span className="ml-2 text-xs tracking-wide text-pink-200">{label} is required</span>)
            }
        </div>
    )
}
export default CustomTagComponent;
