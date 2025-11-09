/**
 * @swagger
 * /api/v1/faculty:
 *   post:
 *     summary: Create a new faculty
 *     tags: [Faculty]
 *     security:
 *       - bearerAuth: []   # Requires authentication
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Computer Science"
 *               description:
 *                 type: string
 *                 example: "Department of Computer Science and Engineering"
 *     responses:
 *       201:
 *         description: Faculty created successfully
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
 *                   example: Faculty created successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6731a1b2c3d4e5f678901234"
 *                     name:
 *                       type: string
 *                       example: "Computer Science"
 *                     description:
 *                       type: string
 *                       example: "Department of Computer Science and Engineering"
 *                     activeStatus:
 *                      type: boolean
 *                      example: true
 *
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-05T09:00:00.000Z"
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-05T09:00:00.000Z"
 *       400:
 *         description: Bad Request — Missing or invalid fields
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Validation failed: 'name' field is required."
 *       401:
 *         description: Unauthorized — Invalid or missing authentication token
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Unauthorized access token"
 *       500:
 *         description: Internal Server Error — Something went wrong on the server
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: "Internal Server Error"
 */

/**
 * @swagger
 * /api/v1/faculty/{id}:
 *   patch:
 *     summary: Update an existing faculty
 *     description: Allows an admin to update a faculty’s name or description by ID.
 *     tags: [Faculty]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the faculty to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Updated Faculty Name
 *               description:
 *                 type: string
 *                 example: Updated faculty description text
 *     responses:
 *       200:
 *         description: Faculty updated successfully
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
 *                   example: Faculty updated successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "67315593b9a53f97e7c8ab45"
 *                     name:
 *                       type: string
 *                       example: Updated Faculty Name
 *                     description:
 *                       type: string
 *                       example: Updated faculty description text
 *       400:
 *         description: Invalid request or validation failed
 *       401:
 *         description: Unauthorized — missing or invalid token
 *       403:
 *         description: Forbidden — only admin can update faculty
 *       404:
 *         description: Faculty not found
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /api/v1/faculty:
 *   get:
 *     summary: Get all faculties (with pagination, search, and toggle)
 *     description: |
 *       Retrieve a list of faculties with flexible query options.
 *       <br><br>
 *       **Examples:**
 *       | Case | Query | Description |
 *       |------|--------|-------------|
 *       | Get paginated data | `/api/v1/faculty?page=1&limit=10` | Returns only 10 results per page |
 *       | Get all data (no pagination) | `/api/v1/faculty?pagination=false` | Returns all faculties at once |
 *       | Search without pagination | `/api/v1/faculty?search=Science&pagination=false` | Returns all matching results |
 *     tags: [Faculty]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *         description: "Page number for pagination (default: 1)"
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *         description: "Number of items per page (default: 10)"
 *       - in: query
 *         name: pagination
 *         schema:
 *           type: boolean
 *           example: true
 *         description: "Set to false to disable pagination and return all results"
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           example: "Science"
 *         description: "Search by faculty name (optional)"
 *     responses:
 *       200:
 *         description: Successfully retrieved faculty list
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
 *                   example: Faculty list fetched successfully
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
 *                         example: "67315593b9a53f97e7c8ab45"
 *                       name:
 *                         type: string
 *                         example: "Faculty of Science"
 *                       description:
 *                         type: string
 *                         example: "Covers departments of Physics, Chemistry, and Biology"
 *                       activeStatus:
 *                         type: boolean
 *                         example: true
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-11-05T09:30:00Z"
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-11-05T10:00:00Z"
 *       400:
 *         description: Invalid query parameters
 *       500:
 *         description: Internal server error
 */



/**
 * @swagger
 * /api/v1/faculty/{id}:
 *   get:
 *     summary: Get a faculty by ID
 *     description: Retrieve detailed information of a single faculty by its unique ID.
 *     tags: [Faculty]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique ID of the faculty
 *     responses:
 *       200:
 *         description: Faculty details retrieved successfully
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
 *                   example: Faculty fetched successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "670bfa38ad33c4b001f8d8b12"
 *                     name:
 *                       type: string
 *                       example: "Science Faculty"
 *                     description:
 *                       type: string
 *                       example: "Focuses on Physics, Chemistry, and Biology."
 *                     activeStatus:
 *                       type: boolean
 *                       example: true
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-01T10:20:30Z"
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-11-04T12:40:20Z"
 *       404:
 *         description: Faculty not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/v1/faculty/{id}:
 *   delete:
 *     summary: Delete a faculty by ID
 *     description: Permanently remove a faculty entry by its ID. Only admins are allowed.
 *     tags: [Faculty]
 *     security:
 *       - bearerAuth: []    # Requires admin authentication
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique ID of the faculty
 *     responses:
 *       200:
 *         description: Faculty deleted successfully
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
 *                   example: Faculty deleted successfully
 *       401:
 *         description: Unauthorized — Missing or invalid token
 *       403:
 *         description: Forbidden — Only admin users can delete faculties
 *       404:
 *         description: Faculty not found
 *       500:
 *         description: Internal server error
 */
