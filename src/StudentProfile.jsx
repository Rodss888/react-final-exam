
import './StudentProfile.css';

function StudentProfile({
  student,
  modules,
  onBack,
  onEdit,
  onManage
}) {
  const initials = student.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(word => word[0])
    .join('')
    .toUpperCase();

  function getRecords(category) {
    const records = student.academicRecords?.[category];

    return Array.isArray(records) ? records : [];
  }

  function money(value) {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP'
    }).format(Number(value) || 0);
  }

  const totalBalance = getRecords('accountabilities')
    .reduce(
      (total, record) =>
        total + (Number(record[3]) || 0),
      0
    );

  const missingCredentials = getRecords('credentials')
    .filter(record =>
      ['missing', 'pending'].includes(
        String(record[1]).toLowerCase()
      )
    ).length;

  const details = [
    ['Full Name', student.name],
    ['Student ID', student.id],
    ['Birthday', student.birthday],
    ['School Year', student.schoolYear],
    ['Course', student.course],
    [
      'School',
      student.school || 'Holy Cross of Davao College'
    ]
  ];

  const stats = [
    {
      label: 'Academic Grades',
      value: getRecords('grades').length
    },
    {
      label: 'Outstanding Balance',
      value: money(totalBalance)
    },
    {
      label: 'Missing / Pending Credentials',
      value: missingCredentials
    }
  ];

  function displayValue(category, index, value) {
    if (
      category === 'accountabilities' &&
      index > 0 &&
      value !== '' &&
      value != null &&
      Number.isFinite(Number(value))
    ) {
      return money(value);
    }

    return value ?? '—';
  }

  return (
    <div className="svp-workspace">

      {/* Back Navigation */}

      <button
        type="button"
        className="adm-secondary svp-back"
        onClick={onBack}
      >
        ← Back to Student Records
      </button>

      {/* Student Profile Banner */}

      <section className="svp-hero">

        <div className="svp-hero-profile">

          <div className="svp-avatar">
            {initials}
          </div>

          <div className="svp-hero-info">

            <span>STUDENT PROFILE</span>

            <h1>{student.name}</h1>

            <p>{student.course}</p>

            <p>Student ID: {student.id}</p>

          </div>

        </div>

        <button
          type="button"
          className="svp-edit-button"
          onClick={onEdit}
        >
          Edit Information
        </button>

      </section>

      {/* Student Statistics */}

      <div className="svp-stat-grid">

        {stats.map(stat => (

          <article
            className="svp-stat"
            key={stat.label}
          >

            <span>{stat.label}</span>

            <strong>{stat.value}</strong>

          </article>

        ))}

      </div>

      {/* Personal Information */}

      <section className="adm-panel">

        <div className="adm-panel-heading">

          <div>

            <h2>Student Information</h2>

            <p>
              Personal and academic account details.
            </p>

          </div>

          <button
            type="button"
            className="adm-secondary"
            onClick={onEdit}
          >
            Edit Information
          </button>

        </div>

        <div className="svp-information-grid">

          {details.map(([label, value]) => (

            <div
              className="svp-information-item"
              key={label}
            >

              <span>{label}</span>

              <strong>
                {value || 'Not provided'}
              </strong>

            </div>

          ))}

        </div>

      </section>

      {/* Academic Records */}

      <div className="svp-section-heading">

        <h2>Academic Records Overview</h2>

        <p>
          Review and manage all records assigned
          to this student.
        </p>

      </div>

      <div className="svp-record-grid">

        {Object.entries(modules).map(
          ([category, config]) => {

            const records = getRecords(category);

            return (

              <section
                className="adm-panel svp-record-panel"
                key={category}
              >

                <div className="adm-panel-heading">

                  <div>

                    <h2>{config.label}</h2>

                    <p>
                      {records.length} assigned records
                    </p>

                  </div>

                  <button
                    type="button"
                    className="adm-secondary"
                    onClick={() =>
                      onManage(category)
                    }
                  >
                    Manage →
                  </button>

                </div>

                {records.length === 0 ? (

                  <div className="svp-empty">

                    <svg
                      width="35"
                      height="35"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden="true"
                    >
                      <path d="M5 2h9l5 5v15H5z" />
                      <path d="M14 2v6h5" />
                      <path d="M8 12h8M8 16h8" />
                    </svg>

                    <p>No records available.</p>

                    <button
                      type="button"
                      className="svp-add-link"
                      onClick={() =>
                        onManage(category)
                      }
                    >
                      + Manage Records
                    </button>

                  </div>

                ) : (

                  <div className="adm-table-wrapper">

                    <table className="adm-table svp-table">

                      <thead>

                        <tr>

                          {config.columns.map(column => (

                            <th key={column}>
                              {column}
                            </th>

                          ))}

                        </tr>

                      </thead>

                      <tbody>

                        {records.map((record, index) => (

                          <tr key={index}>

                            {config.columns.map(
                              (column, i) => (

                                <td key={column}>

                                  {displayValue(
                                    category,
                                    i,
                                    record[i]
                                  )}

                                </td>

                              )
                            )}

                          </tr>

                        ))}

                      </tbody>

                    </table>

                  </div>

                )}

              </section>

            );
          }
        )}

      </div>

    </div>
  );
}

export default StudentProfile;
