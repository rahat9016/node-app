/**
 * @swagger
 * /api/v1/admission/notice:
 *   post:
 *     summary: Create a new Admission
 *     description: |
 *       Allows an admin to create a new Admission profile.  
 *       **Image upload is required.**
 *     tags: [Admission & Notice]
 *     security:
 *       - bearerAuth: []   # Admin authentication required
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - image
 *               - title
 *               - description
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Admission's profile image (required)
 *               title:
 *                 type: string
 *                 example: "Dr. John Doe"
 *                 description: Full name of the Admission
 *               description:
 *                 type: string
 *                 example: "Professor"
 *                 description: Job title or position of the Admission
 *     responses:
 *       201:
 *         description: Admission created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Admission created successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6710f5a4f4a1bcd0019f8c12"
 *                     image:
 *                       type: string
 *                       example: "https://example.com/uploads/Admission.jpg"
 *                     title:
 *                       type: string
 *                       example: "Dr. John Doe"
 *                     description:
 *                       type: string
 *                       example: "Professor"
 *                     activeStatus:
 *                       type: boolean
 *                       example: true
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *       400:
 *         description: Bad Request — Missing or invalid required fields
 *       401:
 *         description: Unauthorized — Missing or invalid access token
 *       403:
 *         description: Forbidden — Only admin can create Admission
 *       500:
 *         description: Internal Server Error
 */



/**
 * @swagger
 * /api/v1/admission/notice/{id}:
 *   patch:
 *     summary: Update a Admission's information
 *     description: |
 *       Allows an **admin** to update a Admission's information.  
 *       All fields are optional.  
 *       Image upload is optional (if provided, must be multipart/form-data).
 *     tags: [Admission & Notice]
 *     security:
 *       - bearerAuth: []   # Requires admin authentication
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: "6710f5a4f4a1bcd0019f8c12"
 *         description: The ID of the Admission to update
 *     requestBody:
 *       required: false
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: New profile image (optional)
 *               title:
 *                 type: string
 *                 example: "Dr. Jane Smith"
 *                 description: Updated name of the Admission
 *               description:
 *                 type: string
 *                 example: "Senior Lecturer"
 *                 description: Updated description of the Admission
 *     responses:
 *       200:
 *         description: Admission updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Admission updated successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6710f5a4f4a1bcd0019f8c12"
 *                     image:
 *                       type: string
 *                       example: "https://example.com/uploads/Admission_new.jpg"
 *                     title:
 *                       type: string
 *                       example: "Dr. Jane Smith"
 *                     position:
 *                       type: string
 *                       example: "Senior Lecturer"
 *                     dateOfJoining:
 *                       type: string
 *                       format: date-time
 *                       example: "2021-03-15T00:00:00.000Z"
 *                     email:
 *                       type: string
 *                       example: "jane.smith@example.com"
 *                     mobile:
 *                       type: string
 *                       example: "018XXXXXXXX"
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-04T10:20:30.000Z"
 *       400:
 *         description: Bad Request — Invalid input or Admission not found
 *       401:
 *         description: Unauthorized — Missing or invalid access token
 *       403:
 *         description: Forbidden — Only admin users can update Admissions
 *       404:
 *         description: Admission not found
 *       500:
 *         description: Internal Server Error
 */


/**
 * @swagger
 * /api/v1/admission/notice:
 *   get:
 *     summary: Get all Admission's
 *     tags: [Admission & Notice]
 *     description: Retrieve a list of all Admissions. Supports pagination, search.
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *         description: "Page number (default: 1)"
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *         description: "Number of items per page (default: 10)"
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           example: John
 *         description: "Search by Admission name, email, or mobile number"
 *     responses:
 *       200:
 *         description: List of Admission's 
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Admission's fetched successfully
 *                 meta:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                       example: 25
 *                     page:
 *                       type: integer
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       example: 10
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: "674c8d0a02e4a4f2aeb45d99"
 *                       name:
 *                         type: string
 *                         example: "John Doe"
 *                       position:
 *                         type: string
 *                         example: "Assistant Professor"
 *                       dateOfJoining:
 *                         type: string
 *                         format: date
 *                         example: "2023-09-01"
 *                       email:
 *                         type: string
 *                         example: "john.doe@example.com"
 *                       mobile:
 *                         type: string
 *                         example: "+8801712345678"
 *                       image:
 *                         type: string
 *                         example: "https://example.com/uploads/Admission.jpg"
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2024-11-05T08:21:00.000Z"
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2024-11-05T09:15:00.000Z"
 *       500:
 *         description: Server error
 */


/**
 * @swagger
 * /api/v1/admission/notice/{id}:
 *   delete:
 *     summary: Delete a Admission by ID
 *     tags: [Admission & Notice]
 *     security:
 *       - bearerAuth: []   # Requires authentication
 *     description: |
 *       Delete a Admission by their unique ID.  
 *       Only accessible by **admin** users.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: "6912deffa7a3b953c812c970"
 *         description: The unique ID of the Admission to delete.
 *     responses:
 *       200:
 *         description: Admission deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Admission deleted successfully
 *       400:
 *         description: Invalid Admission ID
 *       401:
 *         description: Unauthorized — Missing or invalid access token
 *       403:
 *         description: Forbidden — Only admin users can delete Admissions
 *       404:
 *         description: Admission not found
 *       500:
 *         description: Server error
 */
