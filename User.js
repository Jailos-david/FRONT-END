    let users = [
      { name: "Jailos David", role: "Student", id: "S001", course: "Web design and hosting", progress: "80%", grade: "A", lastActive: "2025-08-10" },
      { name: "Salvatory", role: "Instructor", id: "I001", course: "Digital", progress: "-", grade: "-", lastActive: "2025-08-12" },
      { name: "Frank vicent", role: "Student", id: "S002", course: "System analysis and design", progress: "60%", grade: "B", lastActive: "2025-08-09" },
      { name: "Mashaka peter", role: "Admin", id: "A001", course: "-", progress: "-", grade: "-", lastActive: "2025-08-11" },
      { name: "Omary kisizi", role: "Student", id: "S003", course: "Sequential circuit", progress: "90%", grade: "A+", lastActive: "2025-08-12" }
    ];

    function populateTable(tableBodyId, data, columns) {
      const tableBody = document.getElementById(tableBodyId);
      tableBody.innerHTML = '';
      data.forEach(user => {
        const row = document.createElement('tr');
        columns.forEach(col => {
          const cell = document.createElement('td');
          cell.textContent = user[col] || '-';
          row.appendChild(cell);
        });
        if (tableBodyId !== 'exportTableBody') {
          const actionCell = document.createElement('td');
          const viewButton = document.createElement('button');
          viewButton.textContent = 'View Message';
          viewButton.onclick = () => showModal(user);
          actionCell.appendChild(viewButton);
          row.appendChild(actionCell);
        }
        tableBody.appendChild(row);
      });
    }

    function sortTable() {
      const sortValue = document.getElementById('sort').value.toLowerCase();
      const sortedUsers = [...users].sort((a, b) => a[sortValue].localeCompare(b[sortValue]));
      populateTable('tableBody', sortedUsers, ['name', 'role', 'id', 'course', 'progress', 'grade', 'lastActive']);
    }

    function sortTableByColumn(columnIndex) {
      const headers = ['name', 'role', 'id', 'course', 'progress', 'grade', 'lastActive'];
      const sortKey = headers[columnIndex];
      const sortedUsers = [...users].sort((a, b) => a[sortKey].localeCompare(b[sortKey]));
      const currentFilter = document.getElementById('filter').value;
      filterContent(sortedUsers, currentFilter);
    }

    function filterContent(sortedUsers = users, filterValue = document.getElementById('filter').value) {
      const tabs = document.querySelectorAll('.tab-content');
      tabs.forEach(tab => tab.classList.remove('active'));

      const tab = document.getElementById(filterValue);
      tab.classList.add('active');

      if (filterValue === 'all') {
        populateTable('tableBody', sortedUsers, ['name', 'role', 'id', 'course', 'progress', 'grade', 'lastActive']);
      } else if (filterValue === 'students') {
        const students = sortedUsers.filter(user => user.role === 'Student');
        populateTable('studentsTableBody', students, ['name', 'role', 'id', 'course', 'progress', 'grade', 'lastActive']);
      } else if (filterValue === 'instructors') {
        const instructors = sortedUsers.filter(user => user.role === 'Instructor');
        populateTable('instructorsTableBody', instructors, ['name', 'role', 'id', 'course', 'lastActive']);
      } else if (filterValue === 'courses') {
        const sortedByCourse = [...sortedUsers].sort((a, b) => a.course.localeCompare(b.course));
        populateTable('coursesTableBody', sortedByCourse, ['course', 'name', 'role', 'id', 'progress', 'grade', 'lastActive']);
      }
    }

    function openTab(tabId) {
      const tabs = document.querySelectorAll('.tab-content');
      tabs.forEach(tab => tab.classList.remove('active'));
      const tab = document.getElementById(tabId);
      tab.classList.add('active');

      if (tabId === 'export') {
        populateTable('exportTableBody', users, ['name', 'role', 'id', 'course', 'progress', 'grade', 'lastActive']);
      } else if (tabId === 'addUser') {
        populateTable('addUserTableBody', users, ['name', 'role', 'id', 'course', 'progress', 'grade', 'lastActive']);
      }
    }

    function exportUsers() {
      const csvContent = [
        ['Name', 'Role', 'ID', 'Course', 'Progress', 'Grade', 'Last Active'],
        ...users.map(user => [
          user.name,
          user.role,
          user.id,
          user.course,
          user.progress,
          user.grade,
          user.lastActive
        ])
      ].map(row => row.join(',')).join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'users.csv';
      a.click();
      URL.revokeObjectURL(url);
    }

    function addNewUser() {
      const newUser = {
        name: document.getElementById('newName').value,
        role: document.getElementById('newRole').value,
        id: document.getElementById('newId').value,
        course: document.getElementById('newCourse').value || '-',
        progress: document.getElementById('newProgress').value || '-',
        grade: document.getElementById('newGrade').value || '-',
        lastActive: document.getElementById('newLastActive').value || '-'
      };
      if (newUser.name && newUser.id) {
        users.push(newUser);
        populateTable('addUserTableBody', users, ['name', 'role', 'id', 'course', 'progress', 'grade', 'lastActive']);
        document.getElementById('newName').value = '';
        document.getElementById('newRole').value = 'Student';
        document.getElementById('newId').value = '';
        document.getElementById('newCourse').value = '';
        document.getElementById('newProgress').value = '';
        document.getElementById('newGrade').value = '';
        document.getElementById('newLastActive').value = '';
        alert('User added successfully!');
      } else {
        alert('Please fill in Name and ID fields.');
      }
    }

    function showModal(user) {
      const modal = document.getElementById('messageModal');
      const modalContent = document.getElementById('modalContent');
      modalContent.innerHTML = `
        <strong>Name:</strong> ${user.name}<br>
        <strong>Role:</strong> ${user.role}<br>
        <strong>ID:</strong> ${user.id}<br>
        <strong>Course:</strong> ${user.course}<br>
        <strong>Progress:</strong> ${user.progress}<br>
        <strong>Grade:</strong> ${user.grade}<br>
        <strong>Last Active:</strong> ${user.lastActive}
      `;
      modal.style.display = 'flex';
    }

    function closeModal() {
      document.getElementById('messageModal').style.display = 'none';
    }

    // Initialize table
    populateTable('tableBody', users, ['name', 'role', 'id', 'course', 'progress', 'grade', 'lastActive']);