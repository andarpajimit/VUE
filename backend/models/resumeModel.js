const db = require('../db');

const insertResume = async (data) => {
  const {
    name,
    lastName,
    email,
    phoneNumber,
    position,
    preferredInterviewDate,
    joiningDate,
    about
  } = data;

  const query = `
    INSERT INTO candidates 
    (name, last_name, email, phone_number, position, preferred_interview_date, joining_date, about)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
  `;

  await db.query(query, [
    name,
    lastName,
    email,
    phoneNumber,
    position,
    preferredInterviewDate,
    joiningDate,
    about
  ]);
};

const searchResumeByField = async (type, value) => {
  const allowedFields = ['email', 'phone_number'];
  if (!allowedFields.includes(type)) throw new Error('Invalid search type');

  const query = `SELECT * FROM candidates WHERE ${type} = $1`;
  return await db.query(query, [value]);
};

module.exports = {
  insertResume,
  searchResumeByField
};
