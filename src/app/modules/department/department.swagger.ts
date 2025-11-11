/**
 * @swagger
 * /api/v1/department:
 *   post:
 *     summary: Create a new department
 *     tags: [Department]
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
 *         description: department created successfully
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
 *                   example: department created successfully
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
 * /api/v1/department/{id}:
 *   patch:
 *     summary: Update an existing department
 *     description: Allows an admin to update a department’s name or description by ID.
 *     tags: [Department]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the department to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Updated department Name
 *               description:
 *                 type: string
 *                 example: Updated department description text
 *     responses:
 *       200:
 *         description: department updated successfully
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
 *                   example: department updated successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "67315593b9a53f97e7c8ab45"
 *                     name:
 *                       type: string
 *                       example: Updated department Name
 *                     description:
 *                       type: string
 *                       example: Updated department description text
 *       400:
 *         description: Invalid request or validation failed
 *       401:
 *         description: Unauthorized — missing or invalid token
 *       403:
 *         description: Forbidden — only admin can update department
 *       404:
 *         description: department not found
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /api/v1/department:
 *   get:
 *     summary: Get all department (with pagination, search, and toggle)
 *     description: |
 *       Retrieve a list of department with flexible query options.
 *       <br><br>
 *       **Examples:**
 *       | Case | Query | Description |
 *       |------|--------|-------------|
 *       | Get paginated data | `/api/v1/department?page=1&limit=10` | Returns only 10 results per page |
 *       | Get all data (no pagination) | `/api/v1/department?pagination=false` | Returns all department at once |
 *       | Search without pagination | `/api/v1/department?search=Science&pagination=false` | Returns all matching results |
 *     tags: [Department]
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
 *         description: "Search by department name (optional)"
 *     responses:
 *       200:
 *         description: Successfully retrieved department list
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
 *                   example: department list fetched successfully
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
 *                         example: "department of Science"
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
 * /api/v1/department/{id}:
 *   get:
 *     summary: Get a department by ID
 *     description: Retrieve detailed information of a single department by its unique ID.
 *     tags: [Department]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique ID of the department
 *     responses:
 *       200:
 *         description: department details retrieved successfully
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
 *                   example: department fetched successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "670bfa38ad33c4b001f8d8b12"
 *                     name:
 *                       type: string
 *                       example: "Science department"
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
 *         description: department not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/v1/department/{id}:
 *   delete:
 *     summary: Delete a department by ID
 *     description: Permanently remove a department entry by its ID. Only admins are allowed.
 *     tags: [Department]
 *     security:
 *       - bearerAuth: []    # Requires admin authentication
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique ID of the department
 *     responses:
 *       200:
 *         description: department deleted successfully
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
 *                   example: department deleted successfully
 *       401:
 *         description: Unauthorized — Missing or invalid token
 *       403:
 *         description: Forbidden — Only admin users can delete department
 *       404:
 *         description: department not found
 *       500:
 *         description: Internal server error
 */
