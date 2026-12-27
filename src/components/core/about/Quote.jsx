import HighlightText from '../homepage/HighlightText'

const Quote = () => {
    return (
        <div className=" text-xl md:text-4xl font-semibold mx-auto py-5 pb-20 text-center text-white">
            <h2>We are passionate about revolutionizing how people master technology. Scholae combines <HighlightText text={"hands-on engineering"} />, <span className="bg-gradient-to-b from-[#FF512F] to-[#F09819] text-transparent bg-clip-text font-bold">mentor expertise</span> , and an active community to deliver an <span className="bg-gradient-to-b from-[#E65C00] to-[#F9D423] text-transparent bg-clip-text font-bold"> unmatched learning experience.</span></h2>
        </div>
    )
}

export default Quote
