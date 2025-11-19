/**
 * @swagger
 * tags:
 *   - name: Admission Requirement
 *     description: Manage admission requirements
 */

/**
 * @swagger
 * /api/v1/admission/requirement:
 *   post:
 *     summary: Create a new admission requirement
 *     tags: [Admission Requirement]
 *     description: Create a requirement that contains multiple admission processes. Each admissionCategory must be unique.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - admissionProcess
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Undergraduate Admission Requirement"
 *               admissionProcess:
 *                 type: array
 *                 minItems: 1
 *                 items:
 *                   type: object
 *                   required:
 *                     - admissionCategory
 *                     - points
 *                   properties:
 *                     admissionCategory:
 *                       type: string
 *                       enum: [ACADEMIC, DOCUMENTS, TESTS]
 *                       example: "ACADEMIC"
 *                     points:
 *                       type: array
 *                       minItems: 1
 *                       items:
 *                         type: string
 *                       example:
 *                         - "Minimum GPA 4.0"
 *                         - "Science group required"
 *               activeStatus:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Admission requirement created successfully
 *       400:
 *         description: Validation error — duplicate categories or missing fields
 *       500:
 *         description: Internal server error
 */

/**
 * @swagger
 * /api/v1/admission/requirement:
 *   get:
 *     summary: Get all admission requirements with pagination and search
 *     tags: [Admission Requirement]
 *     description: Retrieve a paginated list of admission requirements. Supports search by name.
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *         description: Number of items per page
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           example: Class
 *         description: Search admission requirement by name
 *       - in: query
 *         name: pagination
 *         schema:
 *           type: boolean
 *           example: true
 *         description: Set false to disable pagination and return all results
 *     responses:
 *       200:
 *         description: Admission requirements fetched successfully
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
 *                   example: Admission requirements retrieved successfully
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
 *                         example: "67475e8e2f4a3c001e2b12b5"
 *                       name:
 *                         type: string
 *                         example: "Class 6 Admission"
 *                       admissionProcess:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             admissionCategory:
 *                               type: string
 *                               example: "academic"
 *                             points:
 *                               type: array
 *                               items:
 *                                 type: string
 *                                 example: "Must provide previous class certificate"
 *                       activeStatus:
 *                         type: boolean
 *                         example: true
 */
/**
 * @swagger
 * /api/v1/admission/requirement/{id}:
 *   patch:
 *     summary: Update an admission requirement
 *     tags: [Admission Requirement]
 *     description: Update one or more fields of an existing admission requirement. All fields are optional, but each admissionCategory must be unique.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Admission requirement ID
 *         schema:
 *           type: string
 *           example: "67475e8e2f4a3c001e2b12b5"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Updated Class Six Admission Requirement"
 *               admissionProcess:
 *                 type: array
 *                 description: Array of admission processes (each category must be unique)
 *                 items:
 *                   type: object
 *                   properties:
 *                     admissionCategory:
 *                       type: string
 *                       enum: [ACADEMIC, DOCUMENTS, TESTS]
 *                       example: "DOCUMENTS"
 *                     points:
 *                       type: array
 *                       items:
 *                         type: string
 *                       example: ["Birth certificate required", "Guardian NID required"]
 *               activeStatus:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Admission requirement updated successfully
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
 *                   example: Admission requirement updated successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "67475e8e2f4a3c001e2b12b5"
 *                     name:
 *                       type: string
 *                       example: "Updated Class Six Admission Requirement"
 *                     admissionProcess:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           admissionCategory:
 *                             type: string
 *                             example: "DOCUMENTS"
 *                           points:
 *                             type: array
 *                             items:
 *                               type: string
 *                             example: ["Birth certificate required", "Guardian NID required"]
 *                     activeStatus:
 *                       type: boolean
 *                       example: true
 *       400:
 *         description: Validation error (e.g., duplicate admissionCategory)
 *       404:
 *         description: Admission requirement not found
 */

/**
 * @swagger
 * /api/v1/admission/requirement/{id}:
 *   get:
 *     summary: Get a single admission requirement by ID
 *     tags: [Admission Requirement]
 *     description: Fetch a specific admission requirement using its unique ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Admission requirement ID
 *         schema:
 *           type: string
 *           example: "67475e8e2f4a3c001e2b12b5"
 *     responses:
 *       200:
 *         description: Admission requirement retrieved successfully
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
 *                   example: Admission requirement retrieved successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "67475e8e2f4a3c001e2b12b5"
 *                     name:
 *                       type: string
 *                       example: "Class Six Admission Requirement"
 *                     admissionProcess:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           admissionCategory:
 *                             type: string
 *                             example: "ACADEMIC"
 *                           points:
 *                             type: array
 *                             items:
 *                               type: string
 *                             example: ["Minimum GPA 4.5", "Previous class transcript required"]
 *                     activeStatus:
 *                       type: boolean
 *                       example: true
 *       400:
 *         description: Invalid ID supplied
 *       404:
 *         description: Admission requirement not found
 */

/**
 * @swagger
 * /api/v1/admission/requirement/{id}:
 *   delete:
 *     summary: Delete an admission requirement
 *     tags: [Admission Requirement]
 *     description: Delete a specific admission requirement by its ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: "67475e8e2f4a3c001e2b12b5"
 *         description: The ID of the admission requirement to delete
 *     responses:
 *       200:
 *         description: Admission requirement deleted successfully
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
 *                   example: Admission requirement deleted successfully
 *       400:
 *         description: Invalid ID supplied
 *       404:
 *         description: Admission requirement not found
 */
