// ── Imports ──────────────────────────────────────────────────────────────────
import { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateDisplayPicture } from "../../../../services/operations/SettingsAPI"; // API call to upload profile picture to backend
import IconBtn from "../../../Common/IconBtn"; // Reusable button component with icon support
import { FiUpload } from "react-icons/fi"; // Upload icon from react-icons
import Webcam from "react-webcam"; // Third-party package that renders a live camera feed using the browser's MediaDevices API

const ChangeProfilePicture = () => {
    // ── Redux State ──────────────────────────────────────────────────────────
    const { token } = useSelector((state) => state.auth); // Auth token — sent with the API request to verify the logged-in user
    const { user } = useSelector((state) => state.profile); // Current user object — contains the existing profile image URL and name
    const dispatch = useDispatch(); // Redux dispatch function — used to trigger the upload action

    // ── Local State ──────────────────────────────────────────────────────────
    const [loading, setLoading] = useState(false); // Tracks whether an upload is in progress — disables buttons & shows "Uploading..." text
    const [profilePicture, setProfilePicture] = useState(null); // Stores the actual File object (from file picker OR webcam capture) that will be sent to the server
    const [previewSource, setPreviewSource] = useState(null); // Stores a base64 data URL string used to show an instant preview of the selected/captured image
    const [showWebcam, setShowWebcam] = useState(false); // Boolean toggle — controls whether the webcam panel is visible or hidden

    // ── Refs ──────────────────────────────────────────────────────────────────
    const fileInputRef = useRef(null); // Points to the hidden <input type="file"> element so we can open the file picker dialog programmatically
    const webcamRef = useRef(null); // Points to the <Webcam> component so we can call .getScreenshot() to capture a frame

    // ── Webcam Configuration ─────────────────────────────────────────────────
    // Tells the browser what kind of video stream to request from the camera
    const videoConstraints = {
        width: 1280, // Preferred video width in pixels
        height: 720, // Preferred video height in pixels
        facingMode: "user", // "user" = front camera (selfie), "environment" = back camera (on mobile)
    };

    // ── FILE PICKER FLOW ─────────────────────────────────────────────────────

    // Triggers the hidden file input when the "Select" button is clicked
    // We hide the default <input> because it's ugly, and use a styled button instead
    const handleClick = () => {
        fileInputRef.current.click(); // Programmatically opens the OS file picker dialog
    };

    // Called when the user picks a file from the file picker dialog
    // Reads the selected file and generates a preview
    const handleFileChange = (event) => {
        const file = event.target.files[0]; // Get the first (and only) selected file
        if (file) {
            setProfilePicture(file); // Store the File object for later upload
            previewFile(file); // Generate a base64 preview to show immediately
        }
    };

    // Converts a File object into a base64 data URL string for instant preview
    // Uses the browser's FileReader API — reads the file asynchronously
    const previewFile = (file) => {
        const reader = new FileReader();
        reader.readAsDataURL(file); // Start reading the file as a base64-encoded data URL
        reader.onloadend = () => {
            setPreviewSource(reader.result); // reader.result = "data:image/jpeg;base64,/9j/4AAQ..." → this goes into the <img src>
        };
    };

    // ── WEBCAM FLOW ──────────────────────────────────────────────────────────

    // Converts a base64 data URL (from webcam screenshot) into a real File object
    // This is needed because the server expects a File inside FormData, not a base64 string
    //
    // How it works step by step:
    // Input:  "data:image/jpeg;base64,/9j/4AAQSkZJRg..."
    //   1. Split at "," → arr[0] = "data:image/jpeg;base64", arr[1] = "/9j/4AAQSkZJRg..."
    //   2. Extract MIME type from arr[0] using regex → "image/jpeg"
    //   3. Decode the base64 string (arr[1]) into raw binary using atob()
    //   4. Convert each character's char code into a byte inside a Uint8Array
    //   5. Create a new File object from the byte array
    // Output: File { name: "webcam-capture.jpeg", type: "image/jpeg", ... }
    const dataURLtoFile = (dataUrl, filename) => {
        const arr = dataUrl.split(","); // Split the data URL into metadata and actual data
        const mime = arr[0].match(/:(.*?);/)[1]; // Extract MIME type e.g. "image/jpeg"
        const bstr = atob(arr[1]); // Decode base64 string to binary string
        let n = bstr.length;
        const u8arr = new Uint8Array(n); // Create a typed array to hold the binary data
        while (n--) {
            u8arr[n] = bstr.charCodeAt(n); // Fill each byte with the character code
        }
        return new File([u8arr], filename, { type: mime }); // Create and return a real File object
    };

    // Captures a single frame from the live webcam feed
    // useCallback ensures this function is not recreated on every render (performance optimization)
    const capture = useCallback(() => {
        const screenshot = webcamRef.current?.getScreenshot(); // Returns a base64 data URL of the current camera frame, or null if webcam isn't ready
        if (screenshot) {
            setPreviewSource(screenshot); // Show the captured frame as a preview in the <img> tag
            const file = dataURLtoFile(screenshot, "webcam-capture.jpeg"); // Convert the base64 screenshot into a File object
            setProfilePicture(file); // Store the File object — same as if user picked a file from file picker
            setShowWebcam(false); // Hide the webcam panel since we've captured the photo
        }
    }, [webcamRef]);

    // ── UPLOAD TO SERVER ─────────────────────────────────────────────────────

    // Sends the selected/captured profile picture to the backend server
    // Works the same regardless of whether the image came from file picker or webcam
    const handleFileUpload = () => {
        try {
            setLoading(true); // Show loading state — disables buttons, changes text to "Uploading..."
            const formData = new FormData(); // FormData is required for multipart/form-data file uploads
            formData.append("profilePicture", profilePicture); // Attach the File object with key "profilePicture" (must match what backend expects)
            dispatch(updateDisplayPicture(token, formData)).then(() => {
                setLoading(false); // Upload complete — re-enable buttons
            });
        } catch (error) {
            // console.log("ERROR MESSAGE - ", error.message);
            setLoading(false); // Reset loading state even if there's an error
        }
    };

    // ── Side Effect ──────────────────────────────────────────────────────────
    // Whenever profilePicture changes (new file selected or webcam capture),
    // regenerate the preview — acts as a safety net to keep the UI in sync
    useEffect(() => {
        if (profilePicture) {
            previewFile(profilePicture);
        }
    }, [profilePicture]);

    // ── JSX / UI ─────────────────────────────────────────────────────────────

    return (
        <>
            {/* ── Main Profile Picture Card ─────────────────────────────────── */}
            <div className="flex items-center justify-between rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-8 px-12 text-richblack-5">
                <div className="flex items-center gap-x-4">

                    {/* Profile image preview — shows the captured/selected image, or falls back to the existing profile picture from the server */}
                    <img
                        src={previewSource || user?.image}
                        alt={`profile-${user?.firstName}`}
                        className="aspect-square w-[78px] rounded-full object-cover"
                    />

                    <div className="space-y-2">
                        <p>Change Profile Picture</p>
                        <div className="flex flex-row gap-3">

                            {/* Hidden file input — we trigger it programmatically via fileInputRef when "Select" is clicked */}
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                className="hidden"
                                accept="image/png, image/gif, image/jpeg"
                            />

                            {/* "Select" button — opens the file picker dialog */}
                            <button
                                onClick={handleClick}
                                disabled={loading}
                                className="cursor-pointer rounded-md bg-richblack-700 py-2 px-5 font-semibold text-richblack-50"
                            >
                                Select
                            </button>

                            {/* "Use Camera" / "Close Camera" toggle button — shows or hides the webcam panel below */}
                            <button
                                onClick={() => setShowWebcam((prev) => !prev)}
                                disabled={loading}
                                className="cursor-pointer rounded-md bg-richblack-700 py-2 px-5 font-semibold text-richblack-50"
                            >
                                {showWebcam ? "Close Camera" : "Use Camera"}
                            </button>

                            {/* "Upload" button — sends the profilePicture File to the server */}
                            <IconBtn
                                text={loading ? "Uploading..." : "Upload"}
                                onClick={handleFileUpload}
                            >
                                {!loading && (
                                    <FiUpload className="text-lg text-richblack-900" />
                                )}
                            </IconBtn>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Webcam Panel — only rendered when showWebcam is true ──────── */}
            {showWebcam && (
                <div className="mt-4 flex flex-col items-center gap-4 rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6">

                    {/* Live camera feed — the browser will ask the user for camera permission the first time */}
                    <Webcam
                        audio={false} // We don't need microphone access, just video
                        height={300}
                        width={800}
                        mirrored={true}
                        ref={webcamRef} // Attach the ref so we can call webcamRef.current.getScreenshot()
                        screenshotFormat="image/jpeg" // Format of the captured image
                        videoConstraints={videoConstraints} // Camera settings (resolution, front/back camera)
                        className="rounded-md"
                    />

                    {/* "Capture Photo" button — takes a screenshot of the current webcam frame */}
                    <button
                        onClick={capture}
                        className="cursor-pointer rounded-md bg-yellow-50 py-2 px-5 font-semibold text-richblack-900"
                    >
                        Capture Photo
                    </button>
                </div>
            )}
        </>
    );
};

export default ChangeProfilePicture;

