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
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdmissionRequirement'
 *     responses:
 *       201:
 *         description: Admission requirement created successfully
 *
 *   get:
 *     summary: Get all admission requirements (with optional pagination)
 *     tags: [Admission Requirement]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *     responses:
 *       200:
 *         description: Admission requirements fetched successfully
 *
 * /api/v1/admission/requirement/{id}:
 *   get:
 *     summary: Get admission requirement by ID
 *     tags: [Admission Requirement]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Admission requirement fetched successfully
 *
 *   patch:
 *     summary: Update admission requirement by ID
 *     tags: [Admission Requirement]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdmissionRequirement'
 *     responses:
 *       200:
 *         description: Admission requirement updated successfully
 *
 *   delete:
 *     summary: Delete admission requirement by ID
 *     tags: [Admission Requirement]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Admission requirement deleted successfully
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     AdmissionRequirement:
 *       type: object
 *       required:
 *         - name
 *         - admissionCategory
 *         - points
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the requirement
 *         admissionCategory:
 *           type: string
 *           enum: [ACADEMIC, DOCUMENTS, TESTS]
 *           description: Category of the admission requirement
 *         points:
 *           type: array
 *           items:
 *             type: string
 *           description: List of points for the requirement
 *         activeStatus:
 *           type: boolean
 *           description: Optional active status of the requirement
 */
