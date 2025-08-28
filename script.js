// API endpoint
var API_ENDPOINT = "https://iu8fatzymj.execute-api.ap-south-1.amazonaws.com/chakra";

// Save student data (POST)
$('#savestudent').click(function() {
    var inputData = {
        studentid: $('#studentid').val(),
        name: $('#name').val(),
        class: $('#class').val(),
        age: $('#age').val()
    };

    $.ajax({
        url: API_ENDPOINT,
        type: 'POST',
        data: JSON.stringify(inputData),
        contentType: 'application/json; charset=utf-8',
        success: function(response) {
            $('#studentSaved').text("Student Data Saved!");
            // Optionally clear input fields
            $('#studentid, #name, #class, #age').val('');
        },
        error: function() {
            alert("Error saving student data.");
        }
    });
});

// Retrieve all students (GET)
$('#getstudents').click(function() {
    $.ajax({
        url: API_ENDPOINT,
        type: 'GET',
        contentType: 'application/json; charset=utf-8',
        success: function(response) {
            // Clear existing rows
            $('#studentTable tbody').empty();

            // Loop through response data and append rows
            $.each(response, function(i, student) {
                $('#studentTable tbody').append(
                    `<tr>
                        <td>${student.studentid}</td>
                        <td>${student.name}</td>
                        <td>${student.class}</td>
                        <td>${student.age}</td>
                    </tr>`
                );
            });
        },
        error: function() {
            alert("Error retrieving student data.");
        }
    });
});
