//============================================================================
// Name        : CS300 Project Two
// Author      : Jose Tellez
// Version     : 2.0
// Description : Command-line program that loads course data from a CSV file, 
//               prints a sorted course list, and displays course details 
//               with prerequisites.
//============================================================================

#include <iostream>
#include <fstream>
#include <sstream>
#include <vector>
#include <string>
#include <algorithm>
#include <unordered_map>
#include <unordered_set>

using namespace std;

// Structure that holds info for each course (number, title, prerequisites)
struct Course {
    string courseNumber;
    string courseTitle;
    vector<string> prerequisites;
};

// Function to clean up extra spaces or hidden characters from input
string trim(const string& str) {
    size_t first = str.find_first_not_of(" \t\r\n");
    if (first == string::npos) return "";   // return empty if nothing useful
    size_t last = str.find_last_not_of(" \t\r\n");
    return str.substr(first, (last - first + 1));
}

// Reads the CSV file and stores each course into a vector
vector<Course> loadCourses(const string& filename) {
    vector<Course> courses;
    ifstream file(filename);

    // if the file cannot be opened, show an error and return empty list
    if (!file.is_open()) {
        cerr << "Error: Could not open file " << filename << endl;
        return courses;
    }

    string line;
    while (getline(file, line)) {
        stringstream ss(line);
        string courseNum, courseName;
        Course course;

        // first two fields always: course number and course title
        getline(ss, courseNum, ',');
        getline(ss, courseName, ',');

        course.courseNumber = trim(courseNum);
        course.courseTitle = trim(courseName);

        // collect prerequisites if any are listed after title
        string prereq;
        while (getline(ss, prereq, ',')) {
            prereq = trim(prereq);
            if (!prereq.empty()) {
                course.prerequisites.push_back(prereq);
            }
        }

        // push completed course into vector
        courses.push_back(course);
    }

    file.close();
    return courses;
}

// Creates a lookup map using course numbers as keys
unordered_map<string, Course> createCourseMap(const vector<Course>& courses) {
    unordered_map<string, Course> courseMap;

    for (const auto& course : courses) {
        courseMap[course.courseNumber] = course;
    }

    return courseMap;
}

// Checks whether each course prerequisite exists in the loaded course data
void validatePrerequisites(const vector<Course>& courses) {
    unordered_set<string> courseNumbers;

    // Store all available course numbers
    for (const auto& course : courses) {
        courseNumbers.insert(course.courseNumber);
    }

    bool hasErrors = false;

    // Check each prerequisite against the available course numbers
    for (const auto& course : courses) {
        for (const auto& prereq : course.prerequisites) {
            if (courseNumbers.find(prereq) == courseNumbers.end()) {
                cout << "Warning: " << course.courseNumber
                    << " lists missing prerequisite: " << prereq << endl;
                hasErrors = true;
            }
        }
    }

    if (!hasErrors) {
        cout << "All prerequisites are valid." << endl;
    }
}

// Displays a full course list sorted by course number
void printCourseList(vector<Course>& courses) {
    // lambda sort comparing by course number
    sort(courses.begin(), courses.end(), [](const Course& a, const Course& b) {
        return a.courseNumber < b.courseNumber;
        });

    cout << "\nCourse List:" << endl;
    for (auto& c : courses) {
        cout << c.courseNumber << ": " << c.courseTitle << endl;
    }
    cout << endl;
}

// Shows one course's information including prerequisites
void printCourseInfo(const unordered_map<string, Course>& courseMap,
    const string& courseNumber) {

    // Look up the course directly using its course number
    auto it = courseMap.find(courseNumber);

    if (it != courseMap.end()) {
        const Course& c = it->second;

        cout << "\n" << c.courseNumber << ": " << c.courseTitle << endl;

        if (!c.prerequisites.empty()) {
            cout << "Prerequisites: ";
            for (size_t i = 0; i < c.prerequisites.size(); i++) {
                cout << c.prerequisites[i];
                if (i < c.prerequisites.size() - 1) cout << ", ";
            }
            cout << endl;
        }
        else {
            cout << "Prerequisites: None" << endl;
        }
    }
    else {
        cout << "Course not found." << endl;
    }
}

// =====================
// Main Program Loop
// =====================
int main() {
    vector<Course> courses;   // holds all loaded courses
    unordered_map<string, Course> courseMap; // holds courses for quick lookup
    string filename;          // CSV file name
    int choice = 0;            // menu option input

    while (choice != 9) {
        cout << "\nMenu:" << endl;
        cout << "  1. Load course data file" << endl;
        cout << "  2. Print course list" << endl;
        cout << "  3. Print course information" << endl;
        cout << "  9. Exit" << endl;
        cout << "Enter your choice: ";

        if (!(cin >> choice)) {
            cout << "Invalid input. Please enter a number." << endl;
            cin.clear();
            cin.ignore(10000, '\n');
            continue;
        }

        switch (choice) {
        case 1:
            cout << "Enter file name: ";
            cin.ignore();             // discard any leftover newline
            getline(cin, filename);   // grab the entire filename (with spaces)
            courses = loadCourses(filename);

            if (!courses.empty()) {
                courseMap = createCourseMap(courses);
                cout << "Courses loaded successfully." << endl;

                // Check that all listed prerequisites exist
                validatePrerequisites(courses);
            }
            else {
                courseMap.clear();
            }
            break;

        case 2:
            if (courses.empty()) {
                cout << "Please load a file first (Option 1)." << endl;
            }
            else {
                printCourseList(courses);
            }
            break;

        case 3:
            if (courses.empty()) {
                cout << "Please load a file first (Option 1)." << endl;
            }
            else {
                string courseNum;
                cout << "Enter course number: ";
                cin >> courseNum;
                printCourseInfo(courseMap, courseNum);
            }
            break;

        case 9:
            cout << "Goodbye!" << endl;
            break;

        default:
            cout << "Invalid choice. Please try again." << endl;
        }
    }

    return 0;  // program ends
}
