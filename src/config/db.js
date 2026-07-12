const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

function toTableName(camelCaseName) {
  return camelCaseName.charAt(0).toUpperCase() + camelCaseName.slice(1);
}

class TableClient {
  constructor(modelName) {
    this.modelName = modelName;
    this.tableName = toTableName(modelName);
  }

  async findMany(options = {}) {
    let query = `SELECT * FROM "${this.tableName}"`;
    const values = [];
    let valIndex = 1;

    if (options.where) {
      const keys = Object.keys(options.where);
      if (keys.length > 0) {
        const conditions = [];
        for (const k of keys) {
          const val = options.where[k];
          if (val === null) {
            conditions.push(`"${k}" IS NULL`);
          } else if (typeof val === 'object' && val !== null && 'in' in val) {
            // Support: { id: { in: [...] } }
            const inValues = val.in;
            if (inValues.length === 0) {
              conditions.push('FALSE');
            } else {
              const placeholders = inValues.map(() => `$${valIndex++}`);
              conditions.push(`"${k}" IN (${placeholders.join(', ')})`);
              values.push(...inValues);
            }
          } else {
            conditions.push(`"${k}" = $${valIndex++}`);
            values.push(val);
          }
        }
        query += ' WHERE ' + conditions.join(' AND ');
      }
    }

    if (options.orderBy) {
      let orderParts = [];
      if (Array.isArray(options.orderBy)) {
        // Array format: [{ faculty: 'asc' }, { order: 'asc' }]
        for (const item of options.orderBy) {
          const keys = Object.keys(item);
          for (const k of keys) {
            orderParts.push(`"${k}" ${String(item[k]).toUpperCase()}`);
          }
        }
      } else {
        // Object format: { order: 'asc' }
        const orderByKeys = Object.keys(options.orderBy);
        for (const k of orderByKeys) {
          orderParts.push(`"${k}" ${String(options.orderBy[k]).toUpperCase()}`);
        }
      }
      if (orderParts.length > 0) {
        query += ' ORDER BY ' + orderParts.join(', ');
      }
    }

    const res = await pool.query(query, values);
    const rows = res.rows;

    // Handle nested includes for parent-child relations (specifically NavigationItem)
    if (options.include && this.tableName === 'NavigationItem') {
      for (const row of rows) {
        if (options.include.other_NavigationItem) {
          const childRes = await pool.query(
            `SELECT * FROM "NavigationItem" WHERE "parentId" = $1 ORDER BY "order" ASC`,
            [row.id]
          );
          row.other_NavigationItem = childRes.rows;
        }
      }
    }

    return rows;
  }

  async findUnique(options = {}) {
    let query = `SELECT * FROM "${this.tableName}"`;
    const values = [];
    let valIndex = 1;

    if (options.where) {
      const keys = Object.keys(options.where);
      if (keys.length > 0) {
        query += ' WHERE ' + keys.map(k => {
          values.push(options.where[k]);
          return `"${k}" = $${valIndex++}`;
        }).join(' AND ');
      }
    }

    const res = await pool.query(query, values);
    return res.rows[0] || null;
  }

  async findFirst(options = {}) {
    return this.findUnique(options);
  }

  async create(options = {}) {
    const keys = Object.keys(options.data);
    const cols = keys.map(k => `"${k}"`).join(', ');
    const placeholders = keys.map((_, i) => `$${i + 1}`).join(', ');
    const values = keys.map(k => {
      const val = options.data[k];
      if (typeof val === 'object' && val !== null && !(val instanceof Date)) {
        return JSON.stringify(val);
      }
      return val;
    });

    const query = `INSERT INTO "${this.tableName}" (${cols}) VALUES (${placeholders}) RETURNING *`;
    const res = await pool.query(query, values);
    return res.rows[0];
  }

  async update(options = {}) {
    const keys = Object.keys(options.data);
    const values = [];
    let valIndex = 1;

    const setClause = keys.map(k => {
      const val = options.data[k];
      if (typeof val === 'object' && val !== null && !(val instanceof Date)) {
        values.push(JSON.stringify(val));
      } else {
        values.push(val);
      }
      return `"${k}" = $${valIndex++}`;
    }).join(', ');

    const whereKeys = Object.keys(options.where);
    const whereClause = whereKeys.map(k => {
      values.push(options.where[k]);
      return `"${k}" = $${valIndex++}`;
    }).join(' AND ');

    const query = `UPDATE "${this.tableName}" SET ${setClause} WHERE ${whereClause} RETURNING *`;
    const res = await pool.query(query, values);
    return res.rows[0];
  }

  async delete(options = {}) {
    const values = [];
    let valIndex = 1;
    const whereKeys = Object.keys(options.where);
    const whereClause = whereKeys.map(k => {
      values.push(options.where[k]);
      return `"${k}" = $${valIndex++}`;
    }).join(' AND ');

    const query = `DELETE FROM "${this.tableName}" WHERE ${whereClause} RETURNING *`;
    const res = await pool.query(query, values);
    return res.rows[0];
  }

  async deleteMany(options = {}) {
    let query = `DELETE FROM "${this.tableName}"`;
    const values = [];
    let valIndex = 1;

    if (options.where) {
      const keys = Object.keys(options.where);
      if (keys.length > 0) {
        query += ' WHERE ' + keys.map(k => {
          values.push(options.where[k]);
          return `"${k}" = $${valIndex++}`;
        }).join(' AND ');
      }
    }

    const res = await pool.query(query, values);
    return { count: res.rowCount };
  }

  async upsert(options = {}) {
    const existing = await this.findUnique({ where: options.where });
    if (existing) {
      return this.update({ where: options.where, data: options.update });
    } else {
      return this.create({ data: options.create });
    }
  }
}

const db = {
  aboutTab: new TableClient('aboutTab'),
  academicProgram: new TableClient('academicProgram'),
  facultyMember: new TableClient('facultyMember'),
  contactInquiry: new TableClient('contactInquiry'),
  coreValue: new TableClient('coreValue'),
  download: new TableClient('download'),
  faq: new TableClient('faq'),
  galleryItem: new TableClient('galleryItem'),
  globalSetting: new TableClient('globalSetting'),
  heroSlide: new TableClient('heroSlide'),
  hero3D: new TableClient('hero3D'),
  pillarSlide: new TableClient('pillarSlide'),
  heritageMilestone: new TableClient('heritageMilestone'),
  inquiry: new TableClient('inquiry'),
  navigationItem: new TableClient('navigationItem'),
  notification: new TableClient('notification'),
  newsEvent: new TableClient('newsEvent'),
  nepGuideline: new TableClient('nepGuideline'),
  placementRegistration: new TableClient('placementRegistration'),
  quickStat: new TableClient('quickStat'),
  safetyMeasure: new TableClient('safetyMeasure'),
  securityFeature: new TableClient('securityFeature'),
  studentCornerService: new TableClient('studentCornerService'),
  studentLifeAchievement: new TableClient('studentLifeAchievement'),
  studentLifeActivity: new TableClient('studentLifeActivity'),
  studentLifeFacility: new TableClient('studentLifeFacility'),
  testimonial: new TableClient('testimonial'),
  user: new TableClient('user'),
  vocationalCourse: new TableClient('vocationalCourse'),
  welcomePopup: new TableClient('welcomePopup'),
  chatbotQA: new TableClient('chatbotQA'),
  
  $queryRaw: async (query, values) => {
    const res = await pool.query(query, values);
    return res.rows;
  },
  $disconnect: async () => {
    await pool.end();
  }
};

module.exports = db;
