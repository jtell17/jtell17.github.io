//============================================================================
// Name        : CS300 Project Two
// Author      : Jose Tellez
// Version     : 1.0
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

// Shows one course’s information including prerequisites
void printCourseInfo(const vector<Course>& courses, const string& courseNumber) {
    for (auto& c : courses) {
        if (c.courseNumber == courseNumber) {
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
            return; // course found, stop searching
        }
    }
    cout << "Course not found." << endl;
}

// =====================
// Main Program Loop
// =====================
int main() {
    vector<Course> courses;   // holds all loaded courses
    string filename;          // CSV file name
    int choice = 0;           // menu option input

    while (choice != 9) {
        cout << "\nMenu:" << endl;
        cout << "  1. Load course data file" << endl;
        cout << "  2. Print course list" << endl;
        cout << "  3. Print course information" << endl;
        cout << "  9. Exit" << endl;
        cout << "Enter your choice: ";
        cin >> choice;

        switch (choice) {
        case 1:
            cout << "Enter file name: ";
            cin.ignore();             // discard any leftover newline
            getline(cin, filename);   // grab the entire filename (with spaces)
            courses = loadCourses(filename);
            if (!courses.empty()) {
                cout << "Courses loaded successfully." << endl;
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
                printCourseInfo(courses, courseNum);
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
