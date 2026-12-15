// importing a slice for rating and review
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    ratingsAndReviews : [],
    avgRating: 0,
}

// creating a slice for rating and review
const ratingAndReviewSlice = createSlice({
    name: "ratingAndReview",
    initialState,
    reducers: {
        setRatingsAndReviews: (state, action) => {
            state.ratingsAndReviews = action.payload;
        },
        setAvgRating: (state, action) => {
            state.avgRating = action.payload;
        }
    }
})

export const { setRatingsAndReviews, setAvgRating } = ratingAndReviewSlice.actions;
export default ratingAndReviewSlice.reducer;