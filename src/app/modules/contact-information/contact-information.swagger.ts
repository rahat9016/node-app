/**
 * @swagger
 * /api/v1/contact-information:
 *   post:
 *     summary: Create contact information
 *     tags: [Contact Information]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - location
 *               - phoneNumbers
 *               - emails
 *               - officeTime
 *             properties:
 *               location:
 *                 type: string
 *                 example: Dhaka, Bangladesh
 *               phoneNumbers:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["+8801780000000", "+8801999999999"]
 *               emails:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["support@example.com", "info@example.com"]
 *               officeTime:
 *                 type: string
 *                 example: "10:00 AM - 6:00 PM (Sunday - Thursday)"
 *               activeStatus:
 *                 type: boolean
 *                 default: true
 *     responses:
 *       201:
 *         description: Contact information created successfully
 *       400:
 *         description: Validation or bad request error
 */

/**
 * @swagger
 * /api/v1/contact-information:
 *   patch:
 *     summary: Update contact information
 *     tags: [Contact Information]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               location:
 *                 type: string
 *               phoneNumbers:
 *                 type: array
 *                 items:
 *                   type: string
 *               emails:
 *                 type: array
 *                 items:
 *                   type: string
 *               officeTime:
 *                 type: string
 *               activeStatus:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Contact information updated successfully
 *       400:
 *         description: Invalid ID or validation failed
 *       404:
 *         description: Contact info not found
 */

/**
 * @swagger
 * /api/v1/contact-information:
 *   get:
 *     summary: Get all contact information
 *     tags: [Contact Information]
 *     responses:
 *       200:
 *         description: Successfully retrieved contact info list
 *       404:
 *         description: No data found
 */
