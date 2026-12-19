/**
 * Check whether a user ID appears in a course's studentsEnrolled array.
 * Supports subdocument entries ({ student, purchasedDate }) as well as populated or plain IDs.
 */
export function isStudentEnrolled(studentsEnrolled, userId) {
    if (!userId || !Array.isArray(studentsEnrolled)) return false;
    return studentsEnrolled.some((enrollment) => {
        const enrolledId = enrollment?.student?._id || enrollment?.student || enrollment;
        return enrolledId === userId;
    });
}

