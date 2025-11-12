/**
 * @swagger
 * /api/v1/notice:
 *   post:
 *     summary: Create a new notice
 *     description: Only admin users can create a new notice.
 *     tags: [Notice]
 *     security:
 *       - bearerAuth: []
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
 *                 example: "Mid-Term Exam Announcement"
 *               noticeType:
 *                 type: string
 *                 enum: ['school_notice', 'latest_notice']
 *                 default: 'latest_notice'
 *                 example: "school_notice"
 *     responses:
 *       201:
 *         description: Notice created successfully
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
 *                   example: Notice created successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6710bfa38ad33c4b001f8d8b12"
 *                     name:
 *                       type: string
 *                       example: "Mid-Term Exam Announcement"
 *                     noticeType:
 *                       type: string
 *                       enum: ['school_notice', 'latest_notice']
 *                       example: "latest_notice"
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
 *         description: Bad request (validation failed)
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden — Only admin users can access
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/v1/notice/{id}:
 *   patch:
 *     summary: Update a notice by ID
 *     description: Update notice details. Only admin users can perform this action.
 *     tags: [Notice]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique ID of the notice to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Updated Exam Schedule"
 *               noticeType:
 *                 type: string
 *                 enum: ['school_notice', 'latest_notice']
 *                 example: "school_notice"
 *     responses:
 *       200:
 *         description: Notice updated successfully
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
 *                   example: Notice updated successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6710bfa38ad33c4b001f8d8b12"
 *                     name:
 *                       type: string
 *                       example: "Updated Exam Schedule"
 *                     noticeType:
 *                       type: string
 *                       enum: ['school_notice', 'latest_notice']
 *                       example: "school_notice"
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
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden — Only admin users can update
 *       404:
 *         description: Notice not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/v1/notice:
 *   get:
 *     summary: Get all notices (with pagination, search, and toggle)
 *     description: |
 *       Retrieve a list of notices with flexible query options.
 *       <br><br>
 *       **Examples:**
 *       | Case | Query | Description |
 *       |------|--------|-------------|
 *       | Get paginated data | `/api/v1/notice?page=1&limit=10` | Returns only 10 results per page |
 *       | Get all data (no pagination) | `/api/v1/notice?pagination=false` | Returns all notices at once |
 *       | Search without pagination | `/api/v1/notice?search=Exam&pagination=false` | Returns all matching results |
 *     tags: [Notice]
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
 *           example: "Exam"
 *         description: "Search notices by name (optional)"
 *       - in: query
 *         name: noticeType
 *         schema:
 *           type: string
 *           enum: ['school_notice', 'latest_notice']
 *           example: "latest_notice"
 *         description: "Filter notices by type (optional)"
 *     responses:
 *       200:
 *         description: Successfully retrieved notice list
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
 *                   example: Notice list fetched successfully
 *                 meta:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                       example: 100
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
 *                         example: "6710bfa38ad33c4b001f8d8b12"
 *                       name:
 *                         type: string
 *                         example: "Mid-Term Exam Notice"
 *                       noticeType:
 *                         type: string
 *                         enum: ['school_notice', 'latest_notice']
 *                         example: "latest_notice"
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
 * /api/v1/notice/{id}:
 *   get:
 *     summary: Get a notice by ID
 *     description: Retrieve details of a specific notice.
 *     tags: [Notice]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique ID of the notice
 *     responses:
 *       200:
 *         description: Notice details retrieved successfully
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
 *                   example: Notice fetched successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "6710bfa38ad33c4b001f8d8b12"
 *                     name:
 *                       type: string
 *                       example: "Holiday Notice"
 *                     noticeType:
 *                       type: string
 *                       enum: ['school_notice', 'latest_notice']
 *                       example: "school_notice"
 *                     activeStatus:
 *                       type: boolean
 *                       example: true
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *       404:
 *         description: Notice not found
 *       500:
 *         description: Internal server error
 */


/**
 * @swagger
 * /api/v1/notice/{id}:
 *   delete:
 *     summary: Delete a notice by ID
 *     description: Remove a notice permanently. Only admin users can delete.
 *     tags: [Notice]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The unique ID of the notice
 *     responses:
 *       200:
 *         description: Notice deleted successfully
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
 *                   example: Notice deleted successfully
 *       401:
 *         description: Unauthorized — Missing or invalid token
 *       403:
 *         description: Forbidden — Only admin users can delete notices
 *       404:
 *         description: Notice not found
 *       500:
 *         description: Internal server error
 */
