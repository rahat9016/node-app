/**
 * @swagger
 * /api/v1/office-staff:
 *   post:
 *     summary: Create a Office Staff
 *     description: Only admin users can create Office Staffs. Supports multiple tags assignment.
 *     tags: [Office Staff]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - image
 *               - name
 *               - designation
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 designation: Office Staff image
 *               name:
 *                 type: string
 *                 example: "University Exam Schedule Published"
 *               designation:
 *                 type: string
 *                 example: "Office Boy"
 *     responses:
 *       201:
 *         designation: Office Staff created successfully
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
 *                   example: Office Staff created successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "673168b5f5c3b7a90b3d5678"
 *                     image:
 *                       type: string
 *                       example: "news-20251112.jpg"
 *                     name:
 *                       type: string
 *                       example: "University Exam Schedule Published"
 *                     designation:
 *                       type: string
 *                       example: "The university has published the mid-term exam schedule for 2025."
 *                     activeStatus:
 *                       type: boolean
 *                       example: true
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-12T09:00:00Z"
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-12T09:10:00Z"
 *       400:
 *         designation: Bad request (validation failed)
 *       401:
 *         designation: Unauthorized
 *       403:
 *         designation: Forbidden — Only admin users can access
 *       500:
 *         designation: Internal server error
 */


/**
 * @swagger
 * /api/v1/office-staff:
 *   get:
 *     summary: Get list of news and notices
 *     designation: |
 *       Returns a paginated list of news and notice items. Supports search and active status filtering.
 *       - `search` will match against name and designation (case insensitive).
 *       - `activeStatus` allows filtering by active/inactive items.
 *       - Pagination will work only if limit > 0.
 *
 *     tags: [Office Staff]
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           example: 1
 *         designation: 'Page number for pagination (default: 1)'
 *
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           example: 10
 *         designation: 'Number of items per page (default: 10)'
 *
 *       - in: query
 *         name: search
 *         required: false
 *         schema:
 *           type: string
 *           example: "admission"
 *         designation: Search keyword (matches name & designation)
 *
 *       - in: query
 *         name: activeStatus
 *         required: false
 *         schema:
 *           type: boolean
 *           example: true
 *         designation: Filter based on active status (true or false)
 *
 *     responses:
 *       200:
 *         designation: News and notice list fetched successfully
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
 *                   example: News notices fetched successfully!
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 6732bc4f6b7ed123456a78ef
 *                       name:
 *                         type: string
 *                         example: "New Class Routine Published"
 *                       designation:
 *                         type: string
 *                         example: "The updated class routine for 2025 has been released."
 *                       image:
 *                         type: string
 *                         example: "https://yourdomain.com/uploads/news1.jpg"
 *                       activeStatus:
 *                         type: boolean
 *                         example: true
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-11-17T10:30:00.000Z"
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-11-17T10:35:00.000Z"
 *                 meta:
 *                   type: object
 *                   properties:
 *                     current_page:
 *                       type: integer
 *                       example: 1
 *                     limit:
 *                       type: integer
 *                       example: 10
 *                     total_page:
 *                       type: integer
 *                       example: 5
 *                     previous_page:
 *                       type: integer
 *                       example: null
 *                     next_page:
 *                       type: integer
 *                       example: 2
 *                     total_data:
 *                       type: integer
 *                       example: 42
 *       500:
 *         designation: Internal server error
 */


/**
 * @swagger
 * /api/v1/office-staff/{id}:
 *   delete:
 *     summary: Delete a Office Staff by ID
 *     designation: Remove a specific Office Staff item from the system. Only accessible by admin users.
 *     tags: [Office Staff]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         designation: The unique MongoDB ObjectId of the Office/Staff
 *         example: "6750f6a5413de9c67d884f92"
 *     responses:
 *       200:
 *         designation: Office/Staff deleted successfully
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
 *                   example: "Office/Staff deleted successfully"
 *       404:
 *         designation: Office/Staff not found
 *       401:
 *         designation: Unauthorized access
 *       403:
 *         designation: Admin role required
 *       500:
 *         designation: Internal server error
 */



/**
 * @swagger
 * /api/v1/office-staff/{id}:
 *   get:
 *     summary: Get a single Office Staff by ID
 *     designation: Retrieve a specific Office Staff item using its unique identifier.
 *     tags: [Office Staff]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         designation: The unique MongoDB ObjectId of the Office Staff
 *         example: "6750f6a5413de9c67d884f92"
 *     responses:
 *       200:
 *         designation: Successfully retrieved Office/Staff details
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
 *                   example: "Office/Staff retrieved successfully"
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6750f6a5413de9c67d884f92"
 *                     name:
 *                       type: string
 *                       example: "New Campus Library Opening"
 *                     designation:
 *                       type: string
 *                       example: "We are excited to announce the official opening of the new digital library on campus."
 *                     imageUrl:
 *                       type: string
 *                       example: "https://school.com/uploads/office-1731423005000.jpg"
 *                     activeStatus:
 *                       type: boolean
 *                       example: true
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-12T10:00:00Z"
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-12T10:10:00Z"
 *       404:
 *         designation: Office/Staff not found
 *       500:
 *         designation: Internal server error
 */


/**
 * @swagger
 * /api/v1/office-staff/{id}:
 *   patch:
 *     summary: Update a Office Staff by ID
 *     designation: Update the details of a Office Staff, including optional image and news tags.  
 *       Only provide the fields you want to update.  
 *       Image is uploaded using multipart/form-data.
 *     tags: [Office Staff]
 *     consumes:
 *       - multipart/form-data
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         designation: The unique ID of the Office Staff
 *         example: "6750f6a5413de9c67d884f92"
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               image:
 *                 type: string
 *                 format: binary
 *                 designation: Optional new image file to replace existing one
 *               name:
 *                 type: string
 *                 example: "Updated Campus Library Opening"
 *                 designation: Optional name of the Office/Staff
 *               designation:
 *                 type: string
 *                 example: "Updated designation of the library opening."
 *                 designation: Optional designation of the Office/Staff
 *     responses:
 *       200:
 *         designation: Office/Staff updated successfully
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
 *                   example: "News notice updated successfully!"
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6750f6a5413de9c67d884f92"
 *                     name:
 *                       type: string
 *                       example: "Updated Campus Library Opening"
 *                     designation:
 *                       type: string
 *                       example: "Updated designation of the library opening."
 *                     imageUrl:
 *                       type: string
 *                       example: "http://localhost:5000/uploads/office-1731423005000.jpg"
 *                     activeStatus:
 *                       type: boolean
 *                       example: true
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-12T10:00:00Z"
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-12T10:10:00Z"
 *       400:
 *         designation: Bad request (validation failed or some office staff not found)
 *       404:
 *         designation: Office/Staff not found
 *       500:
 *         designation: Internal server error
 */
