/**
 * @swagger
 * /api/v1/teacher:
 *   post:
 *     summary: Create a new teacher
 *     description: |
 *       Allows an admin to create a new teacher profile.  
 *       **Image upload is required.**
 *     tags: [Teacher]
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
 *               - name
 *               - position
 *               - dateOfJoining
 *               - mobile
 *               - department
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Teacher's profile image (required)
 *               name:
 *                 type: string
 *                 example: "Dr. John Doe"
 *                 description: Full name of the teacher
 *               position:
 *                 type: string
 *                 example: "Professor"
 *                 description: Job title or position of the teacher
 *               dateOfJoining:
 *                 type: string
 *                 format: date
 *                 example: "2020-08-15"
 *                 description: Date the teacher joined
 *               email:
 *                 type: string
 *                 example: "john.doe@example.com"
 *                 description: Email address (optional)
 *               mobile:
 *                 type: string
 *                 example: "017XXXXXXXX"
 *                 description: Mobile number of the teacher
 *               department:
 *                 type: string
 *                 example: "6710cdb312f45690017b4a93"
 *                 description: ObjectId reference to department
 *     responses:
 *       201:
 *         description: Teacher created successfully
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
 *                   example: Teacher created successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6710f5a4f4a1bcd0019f8c12"
 *                     image:
 *                       type: string
 *                       example: "https://example.com/uploads/teacher.jpg"
 *                     name:
 *                       type: string
 *                       example: "Dr. John Doe"
 *                     position:
 *                       type: string
 *                       example: "Professor"
 *                     dateOfJoining:
 *                       type: string
 *                       format: date-time
 *                     email:
 *                       type: string
 *                       example: "john.doe@example.com"
 *                     mobile:
 *                       type: string
 *                       example: "017XXXXXXXX"
 *                     department:
 *                       type: string
 *                       example: "6710cdb312f45690017b4a93"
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
 *         description: Forbidden — Only admin can create teacher
 *       500:
 *         description: Internal Server Error
 */



/**
 * @swagger
 * /api/v1/teacher/{id}:
 *   patch:
 *     summary: Update a teacher's information
 *     description: |
 *       Allows an **admin** to update a teacher's information.  
 *       All fields are optional.  
 *       Image upload is optional (if provided, must be multipart/form-data).
 *     tags: [Teacher]
 *     security:
 *       - bearerAuth: []   # Requires admin authentication
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: "6710f5a4f4a1bcd0019f8c12"
 *         description: The ID of the teacher to update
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
 *               name:
 *                 type: string
 *                 example: "Dr. Jane Smith"
 *                 description: Updated name of the teacher
 *               position:
 *                 type: string
 *                 example: "Senior Lecturer"
 *                 description: Updated position of the teacher
 *               dateOfJoining:
 *                 type: string
 *                 format: date
 *                 example: "2021-03-15"
 *                 description: Updated joining date
 *               email:
 *                 type: string
 *                 example: "jane.smith@example.com"
 *                 description: Updated email address
 *               mobile:
 *                 type: string
 *                 example: "018XXXXXXXX"
 *                 description: Updated mobile number
 *               department:
 *                 type: string
 *                 example: "6710cdb312f45690017b4a93"
 *                 description: Updated department ID (ObjectId)
 *     responses:
 *       200:
 *         description: Teacher updated successfully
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
 *                   example: Teacher updated successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6710f5a4f4a1bcd0019f8c12"
 *                     image:
 *                       type: string
 *                       example: "https://example.com/uploads/teacher_new.jpg"
 *                     name:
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
 *                     department:
 *                       type: string
 *                       example: "6710cdb312f45690017b4a93"
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-04T10:20:30.000Z"
 *       400:
 *         description: Bad Request — Invalid input or teacher not found
 *       401:
 *         description: Unauthorized — Missing or invalid access token
 *       403:
 *         description: Forbidden — Only admin users can update teachers
 *       404:
 *         description: Teacher not found
 *       500:
 *         description: Internal Server Error
 */


/**
 * @swagger
 * /api/v1/teacher:
 *   get:
 *     summary: Get all teachers (with populated department)
 *     tags: [Teacher]
 *     description: Retrieve a list of all teachers. Supports pagination, search, and department population.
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
 *         description: "Search by teacher name, email, or mobile number"
 *     responses:
 *       200:
 *         description: List of teachers with department details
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
 *                   example: Teachers fetched successfully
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
 *                         example: "https://example.com/uploads/teacher.jpg"
 *                       department:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                             example: "674c8d0a02e4a4f2aeb45d22"
 *                           name:
 *                             type: string
 *                             example: "Computer Science"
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
 * /api/v1/teacher-by-department:
 *   get:
 *     summary: Get teachers grouped by department
 *     tags: [Teacher]
 *     description: |
 *       Retrieve all departments with their respective teachers and teacher count.  
 *       You can optionally filter the results using the query parameters below.
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           example: "John"
 *         description: Search teachers by name or email.
 *       - in: query
 *         name: department
 *         schema:
 *           type: string
 *           example: "6710cdb312f45690017b4a93"
 *         description: Filter by department ID.
 *       - in: query
 *         name: activeStatus
 *         schema:
 *           type: boolean
 *           example: true
 *         description: Filter by teacher's active status.
 *     responses:
 *       200:
 *         description: Successfully retrieved departments with their teachers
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
 *                   example: Teachers fetched by department successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: "6710cdb312f45690017b4a93"
 *                       name:
 *                         type: string
 *                         example: "Computer Science"
 *                       description:
 *                         type: string
 *                         example: "Computer Science Department"
 *                       activeStatus:
 *                         type: boolean
 *                         example: true
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2024-01-01T00:00:00.000Z"
 *                       teacherCount:
 *                         type: integer
 *                         example: 1
 *                       teachers:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             _id:
 *                               type: string
 *                               example: "6912deffa7a3b953c812c970"
 *                             name:
 *                               type: string
 *                               example: "Dr. John Doe"
 *                             email:
 *                               type: string
 *                               example: "john.doe@example.com"
 *                             mobile:
 *                               type: string
 *                               example: "017XXXXXXXX"
 *                             position:
 *                               type: string
 *                               example: "Professor"
 *                             dateOfJoining:
 *                               type: string
 *                               format: date
 *                               example: "2020-08-15T00:00:00.000Z"
 *                             image:
 *                               type: string
 *                               example: "image-1762844415065-648026522.png"
 *                             imageUrl:
 *                               type: string
 *                               example: "http://localhost:5000/uploads/image-1762844415065-648026522.png"
 *                             activeStatus:
 *                               type: boolean
 *                               example: true
 *       400:
 *         description: Invalid query parameters
 *       500:
 *         description: Server error
 */

/**
 * @swagger
 * /api/v1/teacher/{id}:
 *   delete:
 *     summary: Delete a teacher by ID
 *     tags: [Teacher]
 *     security:
 *       - bearerAuth: []   # Requires authentication
 *     description: |
 *       Delete a teacher by their unique ID.  
 *       Only accessible by **admin** users.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: "6912deffa7a3b953c812c970"
 *         description: The unique ID of the teacher to delete.
 *     responses:
 *       200:
 *         description: Teacher deleted successfully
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
 *                   example: Teacher deleted successfully
 *       400:
 *         description: Invalid teacher ID
 *       401:
 *         description: Unauthorized — Missing or invalid access token
 *       403:
 *         description: Forbidden — Only admin users can delete teachers
 *       404:
 *         description: Teacher not found
 *       500:
 *         description: Server error
 */
