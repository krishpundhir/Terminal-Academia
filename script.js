/* ====================================================
   OOP MASTERY QUIZ — script.js
   Self-contained: All quiz data, logic, particles,
   timer, scoring, review mode, and results.
   ==================================================== */

/* ====================================================
   QUIZ DATA — 50 Questions
   ==================================================== */
const QUESTIONS = [
  // ── SECTION A: Constructors & Destructors (Q1–Q7) ──
  {
    id: 1,
    section: "Constructors & Destructors",
    type: "Output Prediction",
    lang: "C++",
    text: "What is the exact output of the following C++ program?",
    code: `#include <iostream>
using namespace std;

class integer {
   private:
      int i;
   public:
      integer() {
         cout << "I am created" << endl;
      }
      ~integer() {
         cout << "I am destroyed" << endl;
      }
};

int main() {
   cout << "Outer block starts" << endl;
   integer i1;
   {
      cout << "Inner block starts" << endl;
      integer i2;
      integer i3;
      cout << "Inner block ends" << endl;
   }
   cout << "Outer block ends" << endl;
   return 0;
}`,
    options: [
      "Outer block starts → I am created × 3 → Inner block starts → Inner block ends → I am destroyed × 3 → Outer block ends",
      "Outer block starts → I am created → Inner block starts → I am created → I am created → Inner block ends → I am destroyed → I am destroyed → Outer block ends → I am destroyed",
      "Outer block starts → I am created → Inner block starts → I am created → I am created → Inner block ends → I am destroyed → I am destroyed → I am destroyed → Outer block ends",
      "Outer block starts → Inner block starts → I am created × 3 → Inner block ends → I am destroyed × 3 → Outer block ends"
    ],
    answer: 1,
    explanation: "Objects are constructed in order of declaration and destroyed (LIFO) when they go out of scope. i1 is created first (outer). i2 and i3 are created in the inner block. When the inner block ends, i3 is destroyed first, then i2. Then 'Outer block ends' prints, and finally i1 is destroyed at the end of main. Option C incorrectly places 'Outer block ends' after all destructors."
  },
  {
    id: 2,
    section: "Constructors & Destructors",
    type: "Output Prediction",
    lang: "C++",
    text: "Consider this C++ multilevel inheritance program. What is printed when derived2 d(3,4,5) is constructed?",
    code: `#include <iostream>
using namespace std;

class base {
   protected: int a;
   public:
      base(int a1) { cout << "Base constructor" << endl; a = a1; }
};

class derived1 : public base {
   protected: int b;
   public:
      derived1(int a1, int b1) : base(a1) {
         cout << "Derived1 constructor" << endl;
         b = b1;
      }
};

class derived2 : public derived1 {
   protected: int c;
   public:
      derived2(int a1, int b1, int c1) : derived1(a1, b1) {
         cout << "Derived2 constructor" << endl;
         c = c1;
      }
};

int main() {
   derived2 d(3, 4, 5);
   return 0;
}`,
    options: [
      "Derived2 constructor → Derived1 constructor → Base constructor",
      "Base constructor → Derived1 constructor → Derived2 constructor",
      "Base constructor → Derived2 constructor → Derived1 constructor",
      "Derived1 constructor → Base constructor → Derived2 constructor"
    ],
    answer: 1,
    explanation: "In C++ inheritance, constructors are called from the most base class upward. derived2(3,4,5) triggers derived1(a1,b1) via its initializer list, which triggers base(a1). Execution order: Base constructor first, Derived1 second, Derived2 last. Destructors run in exact reverse order."
  },
  {
    id: 3,
    section: "Constructors & Destructors",
    type: "Output Prediction",
    lang: "C++",
    text: "What is the output of the following C++ program demonstrating the copy constructor?",
    code: `#include <iostream>
using namespace std;

class point {
   private:
      int x, y;
   public:
      point() : x(0), y(0) {}
      point(int x1, int y1) : x(x1), y(y1) {}
      point(point& p) : x(p.x), y(p.y) {}
      void put_point() {
         cout << "(" << x << "," << y << ")" << endl;
      }
};

int main() {
   point p2(4, 6);
   point p3(p2);
   point p4 = p3;
   point p5;
   p5 = p4;
   cout << "P2 = "; p2.put_point();
   cout << "P3 = "; p3.put_point();
   cout << "P4 = "; p4.put_point();
   cout << "P5 = "; p5.put_point();
   return 0;
}`,
    options: [
      "P2 = (4,6), P3 = (0,0), P4 = (4,6), P5 = (4,6)",
      "P2 = (4,6), P3 = (4,6), P4 = (0,0), P5 = (4,6)",
      "P2 = (4,6), P3 = (4,6), P4 = (4,6), P5 = (4,6)",
      "Compilation error: copy constructor parameter must be const"
    ],
    answer: 2,
    explanation: "p3(p2) uses the explicit copy constructor. p4 = p3 also invokes the copy constructor (copy-initialization). p5 = p4 is assignment — the compiler-generated assignment operator does memberwise copy. All four end up with (4,6). A non-const reference copy constructor is valid C++ (though unconventional)."
  },
  {
    id: 4,
    section: "Constructors & Destructors",
    type: "Concept",
    lang: "Java",
    text: "In the following Java program, what does the Cylinder constructor Cylinder(5.0, 10.0) do step-by-step?",
    code: `class Circle {
    protected double radius;
    public Circle() { this.radius = 0.0; }
    public Circle(double radius) { this.radius = radius; }
    public Circle(Circle other) { this.radius = other.radius; }
    public double computeArea() {
        return Math.PI * radius * radius;
    }
}

class Cylinder extends Circle {
    private double height;
    public Cylinder() { super(); this.height = 0.0; }
    public Cylinder(double radius, double height) {
        super(radius);
        this.height = height;
    }
    public double computeVolume() {
        return computeArea() * height;
    }
}

public class Application {
    public static void main(String[] args) {
        Cylinder cylinder = new Cylinder(5.0, 10.0);
        System.out.println("Volume: " + cylinder.computeVolume());
    }
}`,
    options: [
      "Calls Circle() default constructor, sets radius=5.0, height=10.0",
      "Calls Circle(double) via super(radius), sets radius=5.0, then sets height=10.0",
      "Calls Circle(Circle) copy constructor, sets height=10.0",
      "Causes compilation error because Circle.computeArea() is private"
    ],
    answer: 1,
    explanation: "super(radius) in Java calls the parent constructor matching the parameter type (double), setting this.radius = 5.0. Then Cylinder sets this.height = 10.0. computeVolume() then calls computeArea() (inherited from Circle) returning Math.PI * 25 * 10. computeArea() is public, so D is wrong."
  },
  {
    id: 5,
    section: "Constructors & Destructors",
    type: "Output Prediction",
    lang: "C++",
    text: "What is the output of the following C++ program?",
    code: `#include <iostream>
using namespace std;

class point {
   private:
      int x, y;
   public:
      point() : x(0), y(0) {}
      point(int x1, int y1) : x(x1), y(y1) {}
      point(int x1) : x(x1) { y = 0; }
      void put_point() {
         cout << "(" << x << "," << y << ")" << endl;
      }
};

int main() {
   point p1;
   point p2(5, 8);
   point p3(7);
   cout << "P1 = "; p1.put_point();
   cout << "P2 = "; p2.put_point();
   cout << "P3 = "; p3.put_point();
   return 0;
}`,
    options: [
      "P1 = (0,0), P2 = (5,8), P3 = (7,0)",
      "P1 = (0,0), P2 = (5,8), P3 = (7,7)",
      "P1 = (garbage,garbage), P2 = (5,8), P3 = (7,0)",
      "Compilation error: ambiguous constructor call for p3(7)"
    ],
    answer: 0,
    explanation: "Three constructors: default (sets both to 0), two-argument, single-argument (sets x=7 via initializer list, y=0 in body). p1 → (0,0), p2(5,8) → (5,8), p3(7) → (7,0). No ambiguity since each overload has a distinct signature."
  },
  {
    id: 6,
    section: "Constructors & Destructors",
    type: "Concept",
    lang: "C++",
    text: "The following C++ class has a static data member. What will all three objects print for color?",
    code: `#include <iostream>
using namespace std;

class crow {
   private:
      char location[20];
      float age;
      static char color[10];
   public:
      void get_data() { cin >> location >> age; }
      void put_data() {
         cout << location << " " << age << " " << color << endl;
      }
};
char crow::color[10] = "black";

int main() {
   crow c1, c2, c3;
   // Assume input: India 2.3 / USA 4.5 / Africa 2.5
   c1.get_data(); c2.get_data(); c3.get_data();
   c1.put_data(); c2.put_data(); c3.put_data();
   return 0;
}`,
    options: [
      "Each crow prints its own distinct color",
      "All three print \"black\" for color, since color is shared across all instances",
      "Only c1 prints \"black\"; c2 and c3 print garbage",
      "Compilation error: static member array cannot be initialized outside class"
    ],
    answer: 1,
    explanation: "color is declared static — it belongs to the class, not individual objects. All instances share a single copy. It is initialized once via crow::color[10] = \"black\" at file scope. Since no code modifies color, every object's put_data() prints \"black\"."
  },
  {
    id: 7,
    section: "Constructors & Destructors",
    type: "Output Prediction",
    lang: "Java",
    text: "What happens in Java when you call the following constructor chain?",
    code: `class Circle {
    protected double radius;
    public Circle() {
        this.radius = 0.0;
        System.out.println("Circle default constructor");
    }
    public Circle(double r) {
        this.radius = r;
        System.out.println("Circle parameterized constructor");
    }
}

class Cylinder extends Circle {
    private double height;
    public Cylinder() {
        super();
        this.height = 0.0;
        System.out.println("Cylinder default constructor");
    }
    public Cylinder(double r, double h) {
        super(r);
        this.height = h;
        System.out.println("Cylinder parameterized constructor");
    }
}

public class Main {
    public static void main(String[] args) {
        Cylinder c = new Cylinder(3.0, 5.0);
    }
}`,
    options: [
      "Cylinder parameterized constructor → Circle parameterized constructor",
      "Circle parameterized constructor → Cylinder parameterized constructor",
      "Circle default constructor → Cylinder parameterized constructor",
      "Cylinder parameterized constructor only"
    ],
    answer: 1,
    explanation: "In Java, super(r) must be the first statement. It calls Circle(double r) first, printing 'Circle parameterized constructor', then control returns to Cylinder printing 'Cylinder parameterized constructor'. Java enforces parent constructors run before child constructors."
  },

  // ── SECTION B: Static Members (Q8–Q11) ──
  {
    id: 8,
    section: "Static Members",
    type: "Output Prediction",
    lang: "C++",
    text: "What is the value returned by account::get_count() after creating two accounts?",
    code: `#include <iostream>
using namespace std;

class account {
   private:
      static int count;
      int account_no;
      char name[50];
      float bal;
   public:
      void open_account(int a_no, char hol[], float b = 1000.0) {
         count++;
         account_no = a_no;
         bal = b;
      }
      static int get_count() { return count; }
};
int account::count;   // zero-initialized

int main() {
   account accts[50];
   accts[0].open_account(1000, "Alice", 5000.0);
   accts[1].open_account(1001, "Bob");
   cout << "Total accounts: " << account::get_count() << endl;
   return 0;
}`,
    options: [
      "0",
      "1",
      "2",
      "Undefined, because count is not explicitly initialized to 0"
    ],
    answer: 2,
    explanation: "int account::count; at file scope zero-initializes the static integer to 0. Each open_account call increments count by 1. After two calls, count equals 2. Static member variables at namespace scope are zero-initialized by default in C++."
  },
  {
    id: 9,
    section: "Static Members",
    type: "Output Prediction",
    lang: "Java",
    text: "What will the following Java program output?",
    code: `class Circle {
    double radius;
    static int noOfObjects = 0;

    Circle() {
        radius = 1.0;
        noOfObjects++;
    }
    Circle(double r) {
        radius = r;
        noOfObjects++;
    }
    static int getNumberOfObjects() {
        return noOfObjects;
    }
    double area() {
        return 3.14 * radius * radius;
    }
}

public class TestCircle1 {
    public static void main(String[] args) {
        Circle c1 = new Circle();
        Circle c2 = new Circle(5.0);
        System.out.println(Circle.getNumberOfObjects());
        System.out.println(c2.getNumberOfObjects());
    }
}`,
    options: [
      "1 then 2",
      "2 then 2",
      "2 then runtime error",
      "Compilation error: static method cannot be called on instance"
    ],
    answer: 1,
    explanation: "noOfObjects is static, shared across all instances. After creating c1 and c2, noOfObjects = 2. Calling a static method via an instance reference (c2.getNumberOfObjects()) is legal in Java (though discouraged). Both lines print 2."
  },
  {
    id: 10,
    section: "Static Members",
    type: "Concept",
    lang: "C++",
    text: "Which of the following correctly describes why get_count() is declared static in the account class?",
    code: `class account {
   private:
      static int count;
      int account_no;
      float bal;
   public:
      static int get_count() { return count; }
      float show_bal() { return bal; }
};`,
    options: [
      "Because it is defined outside the class body",
      "Because it needs to access count which is static, and static functions cannot access non-static members",
      "Because it can be called on the class name without an object, and it only accesses the shared static count",
      "Because static functions are faster than regular member functions"
    ],
    answer: 2,
    explanation: "A static member function belongs to the class, not any object. It can be called as account::get_count() without an object. Static member functions can only access static data members (no 'this' pointer). show_bal() cannot be static because it accesses bal, a non-static variable."
  },
  {
    id: 11,
    section: "Static Members",
    type: "Output Prediction",
    lang: "Java",
    text: "What will the Java program print? Focus on the static variable behavior.",
    code: `class Circle {
    double radius;
    static int noOfObjects = 0;

    Circle() { radius = 1.0; noOfObjects++; }
    Circle(double r) { radius = r; noOfObjects++; }
    static int getNumberOfObjects() { return noOfObjects; }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(Circle.getNumberOfObjects());
        Circle c1 = new Circle();
        System.out.println(Circle.getNumberOfObjects());
        Circle c2 = new Circle(3.0);
        Circle c3 = new Circle(7.5);
        System.out.println(Circle.getNumberOfObjects());
    }
}`,
    options: [
      "0, 1, 3",
      "1, 1, 3",
      "0, 1, 2",
      "0, 2, 3"
    ],
    answer: 0,
    explanation: "Before any object is created, noOfObjects = 0. After c1: 1. After c2 and c3 (two more increments): 3. Static variables persist their value between object creations — they are class-level data, not instance-level."
  },

  // ── SECTION C: Inheritance (Q12–Q18) ──
  {
    id: 12,
    section: "Inheritance",
    type: "Concept",
    lang: "C++",
    text: "In this C++ program, why can circle_ext access r directly?",
    code: `#include <iostream>
using namespace std;

class circle {
   protected:
      double r;
   public:
      circle(double r1) { r = r1; }
      double area() { return 3.14 * r * r; }
};

class circle_ext : public circle {
   public:
      circle_ext(double r1) : circle(r1) {}
      double peri() { return 2 * 3.14 * r; }
};

int main() {
   circle_ext c2(2.5);
   cout << "Area = " << c2.area() << endl;
   cout << "Perimeter = " << c2.peri() << endl;
   return 0;
}`,
    options: [
      "r is public in circle, so it is accessible everywhere",
      "r is protected in circle, which means derived classes can access it directly",
      "circle_ext is a friend of circle",
      "Compilation error: derived classes cannot access base class members directly"
    ],
    answer: 1,
    explanation: "protected access means the member is inaccessible from outside but directly accessible within derived classes. Since circle_ext publicly inherits from circle, it gains access to all protected members, including r. If r were private, circle_ext would need getter methods."
  },
  {
    id: 13,
    section: "Inheritance",
    type: "Output Prediction",
    lang: "C++",
    text: "In the vehicle hierarchy program, what is the output for the bus object?",
    code: `class vehicle {
   protected: double price;
   public:
      vehicle(double p) { price = p; }
      void put_data() { cout << "Price(lacs) = " << price << endl; }
};

class road_vehicle : public vehicle {
   protected: char chasis_no[10];
   public:
      road_vehicle(double p, char c[]) : vehicle(p) {
         strcpy(chasis_no, c);
      }
      void put_data() {
         vehicle::put_data();
         cout << "Chasis number = " << chasis_no << endl;
      }
};

class bus : public road_vehicle {
   protected: int seating_cap;
   public:
      bus(double p, char c[], int s) : road_vehicle(p, c) {
         seating_cap = s;
      }
      void put_data() {
         road_vehicle::put_data();
         cout << "Seating capacity = " << seating_cap << endl;
      }
};

int main() {
   bus b1(12.34, "9234XYZW3", 45);
   b1.put_data();
   return 0;
}`,
    options: [
      "Price(lacs) = 12.34 only",
      "Price(lacs) = 12.34 → Chasis number = 9234XYZW3 → Seating capacity = 45",
      "Seating capacity = 45 → Chasis number = 9234XYZW3 → Price(lacs) = 12.34",
      "Compilation error: road_vehicle::put_data() cannot be called from bus"
    ],
    answer: 1,
    explanation: "bus::put_data() calls road_vehicle::put_data() explicitly via scope resolution. road_vehicle::put_data() in turn calls vehicle::put_data(). The chain prints: price first, then chassis number, then seating capacity — top-down in the inheritance chain."
  },
  {
    id: 14,
    section: "Inheritance",
    type: "Output Prediction",
    lang: "C++",
    text: "What does the following C++ multiple inheritance program output?",
    code: `#include <iostream>
using namespace std;

class Num {
   private: int r;
   public:
      Num(int a) { r = a; }
      void put_data() { cout << r << " "; }
};

class Pair {
   private: int p, q;
   public:
      Pair(int m, int n) { p = m; q = n; }
      void put_data() { cout << p << " " << q << " "; }
};

class Triplet : public Num, public Pair {
   public:
      Triplet(int a, int b, int c) : Num(a), Pair(b, c) {}
      void put_data() {
         Num::put_data();
         Pair::put_data();
         cout << endl;
      }
};

int main() {
   Triplet t1(2, 3, 4);
   t1.put_data();
   return 0;
}`,
    options: [
      "2 3 4 (on one line)",
      "2 \\n 3 4 \\n",
      "Compilation error: multiple inheritance causes ambiguity in put_data",
      "3 4 2 (reversed)"
    ],
    answer: 0,
    explanation: "Triplet inherits from both Num and Pair (multiple inheritance). Triplet::put_data() explicitly resolves ambiguity by calling Num::put_data() (prints '2 ') then Pair::put_data() (prints '3 4 '), followed by endl. Output: '2 3 4' on one line."
  },
  {
    id: 15,
    section: "Inheritance",
    type: "Output Prediction",
    lang: "Java",
    text: "What is the output of this Java program demonstrating the super keyword?",
    code: `class Circle {
    protected double radius;
    public Circle(double radius) {
        this.radius = radius;
        System.out.println("Circle created with radius: " + radius);
    }
    public double computeArea() {
        return Math.PI * radius * radius;
    }
}

class Cylinder extends Circle {
    private double height;
    public Cylinder(double radius, double height) {
        super(radius);
        this.height = height;
        System.out.println("Cylinder created with height: " + height);
    }
    public double computeVolume() {
        return computeArea() * height;
    }
}

public class Main {
    public static void main(String[] args) {
        Cylinder cyl = new Cylinder(5.0, 10.0);
        System.out.printf("Volume: %.2f%n", cyl.computeVolume());
    }
}`,
    options: [
      "Cylinder created with height: 10.0 → Circle created with radius: 5.0 → Volume: 785.40",
      "Circle created with radius: 5.0 → Cylinder created with height: 10.0 → Volume: 785.40",
      "Volume: 785.40 only",
      "Compilation error: super(radius) must be the last statement in the constructor"
    ],
    answer: 1,
    explanation: "super(radius) calls the Circle constructor first (Java enforces super() as first statement). So 'Circle created with radius: 5.0' prints first, then 'Cylinder created with height: 10.0'. computeVolume() = Math.PI * 25 * 10 ≈ 785.40. Option D is wrong — super() must be first, not last."
  },
  {
    id: 16,
    section: "Inheritance",
    type: "Concept",
    lang: "Java",
    text: "In Java, what is the primary mechanism used to achieve 'multiple inheritance of type' in the following code?",
    code: `interface Engine {
    void startEngine();
}

class Vehicle {
    void move() {
        System.out.println("The vehicle is moving.");
    }
}

class Car extends Vehicle implements Engine {
    @Override
    public void startEngine() {
        System.out.println("Car engine started.");
    }
}

public class MultipleInheritanceDemo {
    public static void main(String[] args) {
        Car myCar = new Car();
        myCar.startEngine();
        myCar.move();
    }
}`,
    options: [
      "Car extends both Vehicle and Engine using extends",
      "Java allows multiple inheritance of implementation; Car inherits from both Vehicle and Engine",
      "Car inherits implementation from Vehicle and declares a contract via implements Engine, achieving multiple inheritance of type through interfaces",
      "Compilation error: Java does not support multiple inheritance"
    ],
    answer: 2,
    explanation: "Java does not support multiple inheritance of implementation, but supports multiple inheritance of type through interfaces. Car extends Vehicle provides implementation inheritance. implements Engine forces Car to provide startEngine(), establishing an IS-A relationship with the Engine type. Output: 'Car engine started.' then 'The vehicle is moving.'"
  },
  {
    id: 17,
    section: "Inheritance",
    type: "Output Prediction",
    lang: "C++",
    text: "In the C++ cylinder class inheriting from circle, what is the output?",
    code: `#include <iostream>
using namespace std;

class circle {
   protected: double r;
   public:
      circle(double r1) { r = r1; }
      double area() { return 3.14 * r * r; }
};

class cylinder : public circle {
   protected: double h;
   public:
      cylinder(double r1, double h1) : circle(r1) { h = h1; }
      double volume() { return area() * h; }
};

int main() {
   cylinder c1(3.4, 7.8);
   cout << "Volume = " << c1.volume() << endl;
   return 0;
}`,
    options: [
      "Volume = 283.128",
      "Volume = 0",
      "Volume = 36.2984",
      "Compilation error: area() is not accessible in cylinder"
    ],
    answer: 0,
    explanation: "cylinder(3.4, 7.8) calls circle(3.4), setting r = 3.4; h = 7.8. volume() calls area() inherited from circle. Result: 3.14 * 3.4 * 3.4 * 7.8 = 36.2984 * 7.8 ≈ 283.128. This is multilevel inheritance where the derived class reuses the base class method."
  },
  {
    id: 18,
    section: "Inheritance",
    type: "Output Prediction",
    lang: "C++",
    text: "What is the output when a2.search(10) is called on the derived array class (array contains {10, 20, 30, 40, 50})?",
    code: `class array_base {
   protected: int *a; int size;
   public:
      array_base(int s) { size = s; a = new int[size]; }
      int search(int x) {
         cout << "Linear search : ";
         for(int i = 0; i < size; i++)
            if(a[i] == x) return i;
         return -1;
      }
};

class array_derived : public array_base {
   public:
      array_derived(int s) : array_base(s) {}
      int search(int x) {   // overriding
         cout << "Binary search : ";
         int low = 0, mid, high = size;
         while(low <= high) {
            mid = (low + high) / 2;
            if(x < a[mid]) high = mid - 1;
            else if(x > a[mid]) low = mid + 1;
            else return mid;
         }
         return -1;
      }
};

int main() {
   array_derived a2(5);
   // Array contains {10, 20, 30, 40, 50}
   int p = a2.search(10);
   if(p == -1) cout << "Not found" << endl;
   else cout << "Position : " << p + 1 << endl;
   return 0;
}`,
    options: [
      "Linear search : Position : 1",
      "Binary search : Position : 1",
      "Binary search : Not found",
      "Linear search : Not found"
    ],
    answer: 1,
    explanation: "a2 is an array_derived object. a2.search(10) calls array_derived::search() (method overriding — derived class version is called). It prints 'Binary search : ' and finds 10 at index 0. p = 0, so p + 1 = 1 → 'Position : 1'. Without virtual functions, C++ uses static binding based on the object's actual declared type."
  },

  // ── SECTION D: Polymorphism & Virtual Functions (Q19–Q26) ──
  {
    id: 19,
    section: "Polymorphism & Virtual Functions",
    type: "Output Prediction",
    lang: "C++",
    text: "What does the following C++ program print? Note: show_data() is NOT virtual.",
    code: `#include <iostream>
using namespace std;

class base_class {
   protected: int b;
   public:
      base_class(int b1) { b = b1; }
      void show_data() {
         cout << "Base class function" << endl;
         cout << b << endl;
      }
};

class derived_class : public base_class {
   private: int d;
   public:
      derived_class(int b1, int d1) : base_class(b1) { d = d1; }
      void show_data() {
         cout << "Derived class function" << endl;
         cout << b << endl << d << endl;
      }
};

int main() {
   base_class *b;
   base_class b1(5);
   derived_class d1(10, 15);
   b = &b1;
   b->show_data();
   b = &d1;
   b->show_data();
   return 0;
}`,
    options: [
      "Base class function / 5 / Derived class function / 10 / 15",
      "Base class function / 5 / Base class function / 10",
      "Derived class function / 10 / 15 / Base class function / 5",
      "Compilation error: cannot assign derived object address to base pointer"
    ],
    answer: 1,
    explanation: "Without virtual, C++ uses static (early) binding — resolved at compile time based on pointer type. b is base_class*, so b->show_data() always calls base_class::show_data(). When b = &d1, b still calls base_class::show_data(), printing b=10 (value passed to base_class constructor). This is the critical difference from virtual dispatch."
  },
  {
    id: 20,
    section: "Polymorphism & Virtual Functions",
    type: "Output Prediction",
    lang: "C++",
    text: "Now show_data() is declared virtual. What changes in the output?",
    code: `#include <iostream>
using namespace std;

class base_class {
   protected: int b;
   public:
      base_class(int b1) { b = b1; }
      virtual void show_data() {
         cout << "Base class function" << endl;
         cout << b << endl;
      }
};

class derived_class : public base_class {
   private: int d;
   public:
      derived_class(int b1, int d1) : base_class(b1) { d = d1; }
      void show_data() {
         cout << "Derived class function" << endl;
         cout << b << endl << d << endl;
      }
};

int main() {
   base_class *b;
   base_class b1(5);
   derived_class d1(10, 20);
   b = &b1; b->show_data();
   b = &d1; b->show_data();
   return 0;
}`,
    options: [
      "Base class function / 5 / Base class function / 10",
      "Derived class function / 10 / 20 / Base class function / 5",
      "Base class function / 5 / Derived class function / 10 / 20",
      "Compilation error: virtual function cannot access protected members"
    ],
    answer: 2,
    explanation: "With virtual, C++ uses dynamic (late) binding via the vtable. The function is determined at runtime based on the actual type of the object. b = &b1 (actual type: base_class) → 'Base class function / 5'. b = &d1 (actual type: derived_class) → 'Derived class function / 10 / 20'. This is runtime polymorphism."
  },
  {
    id: 21,
    section: "Polymorphism & Virtual Functions",
    type: "Output Prediction",
    lang: "C++",
    text: "This C++ program uses an array of base class pointers with virtual functions. What is the output?",
    code: `#include <iostream>
using namespace std;

class base_class {
   protected: int b;
   public:
      base_class(int b1) { b = b1; }
      virtual void show_data() {}
};

class derived_class1 : public base_class {
   private: int d1;
   public:
      derived_class1(int b1, int d1) : base_class(b1) { this->d1 = d1; }
      void show_data() {
         cout << "Derived class1 function" << endl;
         cout << b << endl << d1 << endl;
      }
};

class derived_class2 : public base_class {
   private: int d2;
   public:
      derived_class2(int b1, int d2) : base_class(b1) { this->d2 = d2; }
      void show_data() {
         cout << "Derived class2 function" << endl;
         cout << b << endl << d2 << endl;
      }
};

int main() {
   base_class *b[2];
   b[0] = new derived_class1(10, 20);
   b[1] = new derived_class2(30, 40);
   for(int i = 0; i < 2; i++)
      b[i]->show_data();
   return 0;
}`,
    options: [
      "(nothing — base class show_data() is empty)",
      "Derived class1 function / 10 / 20 / Derived class2 function / 30 / 40",
      "Derived class2 function / 30 / 40 / Derived class1 function / 10 / 20",
      "Compilation error: cannot create array of base class pointers"
    ],
    answer: 1,
    explanation: "base_class::show_data() is virtual (empty body). Because of dynamic binding, b[0]->show_data() dispatches to derived_class1::show_data() → 'Derived class1 function / 10 / 20', and b[1]->show_data() dispatches to derived_class2::show_data() → 'Derived class2 function / 30 / 40'. Classic polymorphism pattern."
  },
  {
    id: 22,
    section: "Polymorphism & Virtual Functions",
    type: "Concept",
    lang: "C++",
    text: "The following C++ program has a pure virtual function (abstract class). What happens if you try to instantiate shape directly?",
    code: `#include <iostream>
using namespace std;

class shape {
   protected: float r;
   public:
      shape(float r1) { r = r1; }
      virtual float area() = 0;   // pure virtual
};

class circle : public shape {
   public:
      circle(float r1) : shape(r1) {}
      float area() { return 3.14f * r * r; }
};

class rect : public shape {
   private: float b;
   public:
      rect(float r1, float b1) : shape(r1) { b = b1; }
      float area() { return r * b; }
};

int main() {
   shape s(5.0);   // <-- This line
   return 0;
}`,
    options: [
      "s is created with r=5.0; area() returns 0",
      "s is created with area() unimplemented; calling s.area() causes a runtime crash",
      "Compilation error: cannot instantiate abstract class shape",
      "Compilation error: pure virtual function cannot have a constructor"
    ],
    answer: 2,
    explanation: "A class with at least one pure virtual function (= 0) is an abstract class and cannot be instantiated. The compiler rejects 'shape s(5.0)'. Abstract classes serve as interfaces/contracts: derived classes must override all pure virtual functions to become concrete. Having a constructor is perfectly valid for abstract classes — they can be called by derived classes."
  },
  {
    id: 23,
    section: "Polymorphism & Virtual Functions",
    type: "Concept",
    lang: "Java",
    text: "In the Java abstract class program, which statement is FALSE?",
    code: `abstract class Shape {
    protected float r;
    public Shape(float r1) { this.r = r1; }
    abstract float area();
}

class Circle extends Shape {
    public Circle(float r1) { super(r1); }
    @Override
    float area() { return 3.14f * r * r; }
}

class Rect extends Shape {
    private float b;
    public Rect(float r1, float b1) { super(r1); this.b = b1; }
    @Override
    float area() { return r * b; }
}

public class ShapeDemo {
    public static void main(String[] args) {
        Shape s1 = new Circle(2.4f);
        Shape s2 = new Rect(3.0f, 5.0f);
        System.out.println("Area = " + s1.area());
        System.out.println("Area = " + s2.area());
    }
}`,
    options: [
      "Shape cannot be instantiated directly",
      "s1.area() calls Circle's area() due to dynamic dispatch",
      "Shape s1 = new Circle(2.4f) is valid because Circle IS-A Shape",
      "Since s1 is declared as type Shape, it calls Shape's area() method"
    ],
    answer: 3,
    explanation: "D is FALSE. In Java, method dispatch is always dynamic (all non-static methods are virtual). Even though s1 is declared as type Shape, the actual object is a Circle. At runtime, Java dispatches s1.area() to Circle.area(), not Shape.area() (which is abstract anyway). Options A, B, C are all true statements."
  },
  {
    id: 24,
    section: "Polymorphism & Virtual Functions",
    type: "Output Prediction",
    lang: "C++",
    text: "What is printed when a base class pointer is cast to a derived class pointer in C++?",
    code: `#include <iostream>
using namespace std;

class base_class {
   protected: int b;
   public:
      base_class(int b1) { b = b1; }
      void show_data() {
         cout << "Base class function" << endl;
         cout << b << endl;
      }
};

class derived_class : public base_class {
   private: int d;
   public:
      derived_class(int b1, int d1) : base_class(b1) { d = d1; }
      void show_data() {
         cout << "Derived class function" << endl;
         cout << b << endl << d << endl;
      }
};

int main() {
   base_class *b;
   derived_class d1(10, 15);
   b = &d1;
   b->show_data();                         // Line A
   ((derived_class *)b)->show_data();      // Line B
   return 0;
}`,
    options: [
      "Line A: Base class function/10 | Line B: Base class function/10",
      "Line A: Derived class function/10/15 | Line B: Derived class function/10/15",
      "Line A: Base class function/10 | Line B: Derived class function/10/15",
      "Line A: Derived class function/10/15 | Line B: Base class function/10"
    ],
    answer: 2,
    explanation: "show_data() is NOT virtual. Line A: b is base_class*, so static binding calls base_class::show_data() → 'Base class function / 10'. Line B: (derived_class *)b casts the pointer — now the compiler sees derived_class*, calling derived_class::show_data() → 'Derived class function / 10 / 15'. This shows how pointer casting achieves derived-class behavior without virtual functions."
  },
  {
    id: 25,
    section: "Polymorphism & Virtual Functions",
    type: "Output Prediction",
    lang: "Java",
    text: "In the Java interface-based polymorphism program, what is the output?",
    code: `interface Payment {
    void makePayment(double amount);
}

class CreditCard implements Payment {
    private String cardNumber;
    public CreditCard(String cardNumber) { this.cardNumber = cardNumber; }
    @Override
    public void makePayment(double amount) {
        System.out.println("Paid " + amount + " using Credit Card: " + cardNumber);
    }
}

class PayPal implements Payment {
    private String email;
    public PayPal(String email) { this.email = email; }
    @Override
    public void makePayment(double amount) {
        System.out.println("Paid " + amount + " using PayPal account: " + email);
    }
}

public class PaymentDemo {
    public static void main(String[] args) {
        Payment p1 = new CreditCard("1234-5678-9012-3456");
        Payment p2 = new PayPal("user@example.com");
        p1.makePayment(100.50);
        p2.makePayment(75.25);
    }
}`,
    options: [
      "Paid 100.5 using Credit Card: 1234-5678-9012-3456 / Paid 75.25 using PayPal account: user@example.com",
      "Paid 100.50 using Credit Card: 1234-5678-9012-3456 / Paid 75.25 using PayPal account: user@example.com",
      "Compilation error: Payment interface cannot be used as a variable type",
      "Runtime error: interface cannot hold object references"
    ],
    answer: 0,
    explanation: "Java's default double to String conversion omits trailing zeros — 100.50 prints as 100.5. Java interfaces can be used as variable types (interface references). Dynamic dispatch routes p1.makePayment to CreditCard and p2.makePayment to PayPal. The correct output matches option A with 100.5, not 100.50."
  },
  {
    id: 26,
    section: "Polymorphism & Virtual Functions",
    type: "Concept",
    lang: "C++",
    text: "What OOP concept does this C++ code demonstrate, and what is the output?",
    code: `#include <iostream>
using namespace std;

class shape {
   protected: float r;
   public:
      shape(float r1) { r = r1; }
      virtual float area() = 0;
};

class circle : public shape {
   public:
      circle(float r1) : shape(r1) {}
      float area() { return 3.14f * r * r; }
};

class rect : public shape {
   private: float b;
   public:
      rect(float r1, float b1) : shape(r1) { b = b1; }
      float area() { return r * b; }
};

int main() {
   shape *s[2];
   s[0] = new circle(2.4f);
   s[1] = new rect(3.0f, 5.0f);
   for(int i = 0; i < 2; i++)
      cout << "Area = " << s[i]->area() << endl;
   return 0;
}`,
    options: [
      "Compile-time polymorphism (function overloading); outputs two identical area values",
      "Runtime polymorphism via virtual functions and abstract class; outputs circle area then rect area",
      "Operator overloading; function dispatch depends on operand types",
      "Static binding; always calls shape::area() which is zero"
    ],
    answer: 1,
    explanation: "This is runtime polymorphism (dynamic dispatch) via an abstract base class shape with pure virtual area() = 0 and concrete derived classes that override it. s[0]->area() dispatches to circle::area() ≈ 18.09, s[1]->area() dispatches to rect::area() = 15.0. The shape array holds heterogeneous objects — the hallmark of runtime polymorphism."
  },

  // ── SECTION E: Access Modifiers & Friend (Q27–Q30) ──
  {
    id: 27,
    section: "Access Modifiers & Friend",
    type: "Concept",
    lang: "C++",
    text: "Which line causes a compilation error in this C++ program?",
    code: `#include <iostream>
using namespace std;

class base {
   private:   int a;
   protected: int b;
   public:    int c;
};

class derived : public base {
   public:
      void show() {
         // int x = a;   // Line 1
         int y = b;      // Line 2
         int z = c;      // Line 3
         cout << y << " " << z << endl;
      }
};

int main() {
   derived d;
   // d.a = 10;   // Line 4
   // d.b = 20;   // Line 5
   d.c = 30;      // Line 6
   d.show();
   return 0;
}`,
    options: [
      "Line 2 (b is protected, not accessible in derived)",
      "Line 6 (c is public in base but changes in derived)",
      "Line 1 and Line 4 would cause errors if uncommented — private members are inaccessible in derived classes and from outside",
      "No error in any line as written; all commented lines would also be valid"
    ],
    answer: 2,
    explanation: "As written, Lines 2, 3, and 6 are valid. If uncommented: Line 1 — a is private, inaccessible even in derived classes → error. Line 4 — a is private, inaccessible from main → error. Line 5 — b is protected, not accessible from outside (main) → error. Line 6 — c is public, accessible from anywhere → valid. Access hierarchy: private < protected < public."
  },
  {
    id: 28,
    section: "Access Modifiers & Friend",
    type: "Output Prediction",
    lang: "C++",
    text: "What is the output of this C++ friend class program?",
    code: `#include <iostream>
using namespace std;

class num_pair {
   private: int m, n;
   public:
      num_pair(int m1, int n1) { m = m1; n = n1; }
      friend class display;
};

class display {
   public:
      void format1(num_pair p) {
         cout << "(" << p.m << "," << p.n << ")" << endl;
      }
      void format2(num_pair p) {
         cout << "[" << p.m << "," << p.n << "]" << endl;
      }
};

int main() {
   num_pair p1(3, 4);
   num_pair p2(5, 7);
   display d;
   d.format1(p1);
   d.format2(p2);
   return 0;
}`,
    options: [
      "(3,4) then [5,7]",
      "Compilation error: display cannot access m and n because they are private",
      "(3,4) then (5,7)",
      "[3,4] then [5,7]"
    ],
    answer: 0,
    explanation: "'friend class display' grants the entire display class access to all private members of num_pair, including m and n. format1() uses parentheses and format2() uses brackets. Output: (3,4) on first line, [5,7] on second. Friend declarations allow closely coupled classes to cooperate."
  },
  {
    id: 29,
    section: "Access Modifiers & Friend",
    type: "Output Prediction",
    lang: "C++",
    text: "Consider the following C++ program with a friend function between two classes. What is the output?",
    code: `#include <iostream>
using namespace std;

class float_obj;  // forward declaration

class integer {
   private: int i;
   public:
      integer(int i1) { i = i1; }
      friend float_obj add(integer, float_obj);
};

class float_obj {
   private: float f;
   public:
      float_obj(float f1) { f = f1; }
      void put_float() { cout << f << endl; }
      friend float_obj add(integer, float_obj);
};

float_obj add(integer i1, float_obj f1) {
   return float_obj(i1.i + f1.f);
}

int main() {
   integer i1(5);
   float_obj f1(6.7f);
   float_obj f2 = add(i1, f1);
   cout << "Addition is : ";
   f2.put_float();
   return 0;
}`,
    options: [
      "Addition is : 11",
      "Addition is : 11.7",
      "Compilation error: friend function cannot access members of both classes",
      "Addition is : 6.7"
    ],
    answer: 1,
    explanation: "add() is a friend function of both integer and float_obj, so it accesses i1.i (private int) and f1.f (private float). i1.i + f1.f = 5 + 6.7f = 11.7f. This value constructs a float_obj returned as f2. put_float() prints 11.7. The forward declaration 'class float_obj' is necessary so integer's friend declaration can reference float_obj before its full definition."
  },
  {
    id: 30,
    section: "Access Modifiers & Friend",
    type: "Concept",
    lang: "Java",
    text: "What happens if you try to access cardNumber in PaymentDemo's main method directly?",
    code: `class CreditCard implements Payment {
    private String cardNumber;
    public CreditCard(String cardNumber) { this.cardNumber = cardNumber; }
    @Override
    public void makePayment(double amount) {
        System.out.println("Paid " + amount + " using Card: " + cardNumber);
    }
}

public class PaymentDemo {
    public static void main(String[] args) {
        CreditCard cc = new CreditCard("1234");
        System.out.println(cc.cardNumber);  // This line
    }
}`,
    options: [
      "Prints \"1234\" because the object has been constructed with that value",
      "Compilation error: cardNumber has private access in CreditCard",
      "Runtime error: NullPointerException accessing private field",
      "Prints null because private fields are not initialized"
    ],
    answer: 1,
    explanation: "cardNumber is declared private in CreditCard. In Java, private means the field is accessible only within the class it is declared in — not from subclasses, not from the same package, not from external classes. Accessing cc.cardNumber from PaymentDemo.main() is a compilation error. A getter method (getCardNumber()) would be needed. This is the core of encapsulation."
  },

  // ── SECTION F: Exception Handling (Q31–Q35) ──
  {
    id: 31,
    section: "Exception Handling",
    type: "Output Prediction",
    lang: "C++",
    text: "What is the output when the input is x=4 and y=0?",
    code: `#include <iostream>
using namespace std;

int main() {
   int x, y, z;
   x = 4; y = 0;
   try {
      if(y == 0)
         throw y;
      z = x / y;
      cout << "Division = " << z << endl;
   }
   catch(int y) {
      cout << "Division by zero [y = " << y << "]" << endl;
   }
   return 0;
}`,
    options: [
      "Division = 0",
      "Division by zero [y = 4]",
      "Division by zero [y = 0]",
      "Runtime error: divide by zero"
    ],
    answer: 2,
    explanation: "When y == 0, 'throw y' throws integer value 0 (the value of y at the time of throwing). The catch(int y) block catches it. Inside the catch block, the parameter y shadows the outer y — but its value is the thrown value (0). Output: 'Division by zero [y = 0]'. The z = x / y line is never reached because throw jumps to the catch block."
  },
  {
    id: 32,
    section: "Exception Handling",
    type: "Output Prediction",
    lang: "C++",
    text: "What is the output of the following C++ exception-in-function program?",
    code: `#include <iostream>
using namespace std;

int element_at(int a[], int n, int pos) {
   cout << "start of function" << endl;
   if(pos > n - 1)
      throw pos;
   cout << "Returning value" << endl;
   return a[pos];
}

int main() {
   int a[5] = {10, 20, 30, 40, 50};
   try {
      cout << "First call -->" << endl;
      cout << "Element is = " << element_at(a, 5, 3) << endl;
      cout << endl;
      cout << "Second call -->" << endl;
      cout << "Element is = " << element_at(a, 5, 7) << endl;
      cout << "end of try" << endl;
   }
   catch(int p) {
      cout << "Index value " << p << " is out of range" << endl;
   }
   return 0;
}`,
    options: [
      "First call / start of function / Returning value / Element is = 40 / Second call / start of function / Returning value / Element is = garbage / end of try",
      "First call / start of function / Returning value / Element is = 40 / Second call / start of function / Index value 7 is out of range",
      "First call / Element is = 40 / Second call / Index value 7 is out of range",
      "Compilation error: throw inside a function without try-catch in that function"
    ],
    answer: 1,
    explanation: "First call with pos=3: 3 > 4 is false, no throw. Prints 'start of function' → 'Returning value' → a[3]=40. Second call with pos=7: 7 > 4 is true, throws 7. 'start of function' is printed before the check, but 'Returning value' is NOT. Exception propagates to main's catch: 'Index value 7 is out of range'. 'end of try' is not printed because the throw transfers control."
  },
  {
    id: 33,
    section: "Exception Handling",
    type: "Output Prediction",
    lang: "C++",
    text: "Trace through the multiple-catch program. What is printed for x = 4?",
    code: `#include <iostream>
using namespace std;

int main() {
   for(int x = 1; x <= 5; x++) {
      cout << "X == " << x << endl;
      try {
         if(x == 1)      throw 1;
         else if(x == 2) throw (float)1.5;
         else if(x == 3) throw 'A';
         else if(x == 4) throw (long int)1;
         cout << "No exception thrown" << endl;
      }
      catch(int i)   { cout << "Integer exception : " << i << endl; }
      catch(float f) { cout << "float exception : " << f << endl; }
      catch(char c)  { cout << "Character exception : " << c << endl; }
      catch(...)     { cout << "All other exceptions" << endl; }
      cout << "End of try-catch" << endl << endl;
   }
   return 0;
}`,
    options: [
      "Integer exception : 1",
      "float exception : 1",
      "All other exceptions",
      "Character exception : 1"
    ],
    answer: 2,
    explanation: "For x == 4, 'throw (long int)1' is executed. The catch blocks check for int, float, char — none match long int. The catch-all catch(...) is triggered, printing 'All other exceptions'. Note: long int does not implicitly match int in exception handling. The catch-all acts as a safety net for any exception type not explicitly caught."
  },
  {
    id: 34,
    section: "Exception Handling",
    type: "Output Prediction",
    lang: "C++",
    text: "What is the output of this C++ re-throw program?",
    code: `#include <iostream>
using namespace std;

int main() {
   int x = 0;
   try {
      try {
         if(x == 0)
            throw x;
      }
      catch(int x) {
         cout << "Exception is partially handled : " << x << endl;
         throw;   // rethrow
      }
   }
   catch(int x) {
      cout << "Exception is completely handled : " << x << endl;
   }
   return 0;
}`,
    options: [
      "Exception is partially handled : 0 only",
      "Exception is completely handled : 0 only",
      "Exception is partially handled : 0 / Exception is completely handled : 0",
      "Infinite loop of exception handling"
    ],
    answer: 2,
    explanation: "The inner 'throw x' throws int(0). The inner catch(int x) catches it and prints 'Exception is partially handled : 0'. Then bare 'throw;' rethrows the same exception to the next outer handler. The outer catch(int x) catches it and prints 'Exception is completely handled : 0'. Bare throw rethrows the original exception object unchanged."
  },
  {
    id: 35,
    section: "Exception Handling",
    type: "Output Prediction",
    lang: "C++",
    text: "In the custom exception class program, what is the output when withdraw(-100) is called on an account with balance 500?",
    code: `#include <iostream>
using namespace std;

class Neg_amt {
   private: int amt;
   public:
      Neg_amt(int a) { amt = a; }
      void prt_mes() { cout << "Negative amount exception : " << amt << endl; }
};

class Insuff_amt {
   private: int amt;
   public:
      Insuff_amt(int a) { amt = a; }
      void prt_mes() { cout << "Insufficient balance exception : " << amt << endl; }
};

class Account {
   private: int bal;
   public:
      Account(int b) { bal = b; }
      void withdraw(int a) {
         if(a < 0)       throw Neg_amt(a);
         if(bal - a < 0) throw Insuff_amt(bal - a);
         bal = bal - a;
      }
};

int main() {
   Account a1(500);
   try { a1.withdraw(-100); }
   catch(Neg_amt n1) { n1.prt_mes(); }
   return 0;
}`,
    options: [
      "Insufficient balance exception : -100",
      "Negative amount exception : -100",
      "Negative amount exception : 0",
      "No output — exception is silently swallowed"
    ],
    answer: 1,
    explanation: "withdraw(-100) — first check: -100 < 0 is true, so 'throw Neg_amt(-100)' executes. A Neg_amt object is created with amt = -100. The catch(Neg_amt n1) block catches it and calls n1.prt_mes(), printing 'Negative amount exception : -100'. The second check is never reached. This demonstrates user-defined exception classes — an OOP best practice."
  },

  // ── SECTION G: Operator Overloading (Q36–Q37) ──
  {
    id: 36,
    section: "Operator Overloading",
    type: "Output Prediction",
    lang: "C++",
    text: "What is the output of this C++ operator overloading program?",
    code: `#include <iostream>
using namespace std;

class count {
   private: int c;
   public:
      count(int c1) { c = c1; }
      int get_count() { return c; }
      // prefix
      int operator--() { --c; return c; }
      // postfix
      int operator--(int) { return c--; }
};

int main() {
   count c1(10);
   --c1;
   cout << "Count = " << c1.get_count() << endl;
   int x;
   x = --c1;
   cout << "Count = " << x << endl;
   x = c1--;
   cout << "Count = " << x << endl;
   cout << "c = " << c1.get_count();
   return 0;
}`,
    options: [
      "Count = 9 / Count = 8 / Count = 8 / c = 7",
      "Count = 9 / Count = 9 / Count = 8 / c = 7",
      "Count = 10 / Count = 9 / Count = 8 / c = 7",
      "Count = 9 / Count = 8 / Count = 7 / c = 6"
    ],
    answer: 0,
    explanation: "1. --c1: prefix decrements c from 10→9. get_count()→9. 2. x = --c1: prefix decrements 9→8, returns 8. x=8. 3. x = c1--: postfix returns current value (8) THEN decrements. x=8, c becomes 7. 4. get_count()=7. Key: prefix decrements first and returns new value; postfix returns old value before decrementing."
  },
  {
    id: 37,
    section: "Operator Overloading",
    type: "Concept",
    lang: "C++",
    text: "What OOP concept is demonstrated by the >> and << operator overloading in this C++ code?",
    code: `#include <iostream>
using namespace std;

class Point {
   int x, y;
public:
   friend istream& operator>>(istream &in, Point &p);
   friend ostream& operator<<(ostream &out, const Point &p);
};

istream& operator>>(istream &in, Point &p) {
   cout << "Enter x coordinate: ";
   in >> p.x;
   cout << "Enter y coordinate: ";
   in >> p.y;
   return in;
}

ostream& operator<<(ostream &out, const Point &p) {
   out << "Point coordinates: (" << p.x << ", " << p.y << ")";
   return out;
}

int main() {
   Point p;
   cin >> p;
   cout << p << endl;
   return 0;
}`,
    options: [
      "Method overloading — >> and << are defined with different parameter types",
      "Operator overloading via friend functions, allowing standard stream operators to work with user-defined types",
      "Inheritance — Point extends istream and ostream",
      "Dynamic binding — the correct operator is selected at runtime"
    ],
    answer: 1,
    explanation: "This demonstrates operator overloading using friend functions. The >> and << operators are overloaded as global friend functions that access Point's private x and y. By returning istream& and ostream& (the stream reference), chaining is supported. The 'const Point &p' in << prevents modification during output. This is the idiomatic C++ pattern for making user-defined classes work with standard I/O streams."
  },

  // ── SECTION H: this Pointer & Object Behavior (Q38–Q40) ──
  {
    id: 38,
    section: "this Pointer & Object Behavior",
    type: "Concept",
    lang: "C++",
    text: "What does the this pointer refer to in the elder() function, and what is returned when p1.elder(p2) is called with p1.age=25, p2.age=21?",
    code: `#include <iostream>
using namespace std;

class person {
   private:
      char name[10];
      int age;
   public:
      void get_data() { cin >> name >> age; }
      void put_data() { cout << name << endl << age << endl; }
      person& elder(person& p) {
         if(p.age > age)
            return p;
         else
            return *this;
      }
};

int main() {
   person p1, p2;
   // p1: Rahul, 25  p2: Brijesh, 21
   person& p3 = p1.elder(p2);
   p3.put_data();
   return 0;
}`,
    options: [
      "this refers to p2; returns p2 (age 21)",
      "this refers to p1; since p2.age(21) > p1.age(25) is false, returns *this = p1",
      "this refers to a copy of p1; modification of p3 does not affect p1",
      "Compilation error: cannot return *this from a function"
    ],
    answer: 1,
    explanation: "When p1.elder(p2) is called, 'this' is a pointer to p1 (the calling object). p is a reference to p2. The condition p.age > age → 21 > 25 → false. So 'return *this' returns a reference to p1. p3 is bound to p1, and p3.put_data() prints 'Rahul / 25'. This demonstrates 'this' as a means to return the calling object itself."
  },
  {
    id: 39,
    section: "this Pointer & Object Behavior",
    type: "Output Prediction",
    lang: "Java",
    text: "What does Java's toString() override do in this Circle class?",
    code: `import java.io.*;

class Circle {
    double radius;
    Circle() { radius = 1.0; }
    Circle(double r) { radius = r; }
    double area() { return 3.14 * radius * radius; }
    public String toString() { return "Radius = " + radius; }

    public static void main(String[] args) {
        Circle c1 = new Circle(5.0);
        Circle c2 = c1;
        System.out.println(c1.equals(c2));
        System.out.println(c1);
        System.out.print(c1.area());
    }
}`,
    options: [
      "false / Radius = 5.0 / 78.5",
      "true / Circle@hashcode / 78.5",
      "true / Radius = 5.0 / 78.5",
      "true / Radius = 5.0 / 78.53981..."
    ],
    answer: 2,
    explanation: "c2 = c1 copies the reference (not the object). Both c1 and c2 point to the same object. c1.equals(c2) uses Object.equals() (not overridden) — they are the same object → true. System.out.println(c1) implicitly calls c1.toString() → 'Radius = 5.0'. c1.area() = 3.14 * 25 = 78.5. Note: uses 3.14, not Math.PI, so not the longer decimal in D."
  },
  {
    id: 40,
    section: "this Pointer & Object Behavior",
    type: "Concept",
    lang: "C++",
    text: "In the C++ containership program, how does rect use point objects internally?",
    code: `class point {
   private: int x, y;
   public:
      point() : x(0), y(0) {}
      point(int x1, int y1) : x(x1), y(y1) {}
      int get_x() { return x; }
      int get_y() { return y; }
};

class rect {
   private:
      point l_left;
      point u_right;
   public:
      rect() : l_left(), u_right() {}
      rect(point ul, point lr) : l_left(ul), u_right(lr) {}
      double area() {
         return (u_right.get_x() - l_left.get_x()) *
                (u_right.get_y() - l_left.get_y());
      }
};

int main() {
   point p1(2, 2), p2(4, 4);
   rect r1(p1, p2);
   cout << "Area = " << r1.area() << endl;
   return 0;
}`,
    options: [
      "Inheritance — rect inherits from point to gain coordinate access",
      "Containership (composition) — rect has point objects as member variables",
      "Friend class — rect is a friend of point to access x and y",
      "Interface — point defines a contract that rect implements"
    ],
    answer: 1,
    explanation: "rect has member variables of type point (l_left and u_right). This is containership (composition / HAS-A relationship). rect IS NOT a point (no inheritance) — it HAS points. Getter methods provide controlled access to point's private data. Area = (4-2) * (4-2) = 4. Containership is preferred over inheritance for HAS-A relationships."
  },

  // ── SECTION I: Tricky Edge Cases (Q41–Q45) ──
  {
    id: 41,
    section: "Tricky Edge Cases",
    type: "Concept",
    lang: "C++",
    text: "What is wrong with trying to use array_derived without calling the base constructor properly?",
    code: `#include <iostream>
using namespace std;

class array_base {
   protected: int *a; int size;
   public:
      array_base() { size = 0; a = NULL; }
      array_base(int s) { size = s; a = new int[s]; }
};

class array_derived : public array_base {
   public:
      array_derived(int s) {
         size = s;
         a = new int[size];
      }
      // No explicit base constructor call
};

int main() {
   array_derived ad(5);
   cout << "Size = " << ad.size << endl;
   return 0;
}`,
    options: [
      "Compilation error: size and a are inaccessible",
      "array_base() default constructor is called first, then array_derived constructor body — size is set correctly to 5",
      "Memory is allocated twice: once by array_base() default constructor (NULL), then again in array_derived — causing a memory leak",
      "Runtime error: cannot set a in derived class"
    ],
    answer: 2,
    explanation: "Without explicit base constructor call, the default array_base() is called automatically (sets size=0, a=NULL). Then array_derived's body runs: size=5; a = new int[5]. The new int[5] overwrites a without freeing the NULL pointer (harmless here), but the code works by accident. This is a subtle OOP design flaw — the proper pattern is array_derived(int s) : array_base(s) {}."
  },
  {
    id: 42,
    section: "Tricky Edge Cases",
    type: "Output Prediction",
    lang: "Java",
    text: "What is the output of this Java program that tests abstract class behavior?",
    code: `abstract class Shape {
    protected float r;
    public Shape(float r1) { this.r = r1; }
    abstract float area();

    public float getR() { return r; }
}

class Circle extends Shape {
    public Circle(float r1) { super(r1); }
    @Override
    float area() { return 3.14f * r * r; }
}

public class Main {
    public static void main(String[] args) {
        Shape s = new Circle(3.0f);
        System.out.println("r = " + s.getR());
        System.out.printf("Area = %.2f%n", s.area());
    }
}`,
    options: [
      "r = 3.0 / Area = 28.26",
      "r = 0.0 / Area = 0.00 (abstract class sets r to zero)",
      "Compilation error: cannot declare Shape s because Shape is abstract",
      "Runtime error: getR() not defined in abstract class"
    ],
    answer: 0,
    explanation: "While you cannot instantiate abstract class directly, you CAN declare a variable of abstract type and assign a concrete subclass: 'Shape s = new Circle(3.0f)'. s.getR() is a concrete method in Shape → returns r = 3.0f. s.area() dispatches to Circle.area() = 3.14 * 9 = 28.26. printf('%.2f') → '28.26'. Abstract classes can have concrete methods, constructors, and fields."
  },
  {
    id: 43,
    section: "Tricky Edge Cases",
    type: "Concept",
    lang: "C++",
    text: "In this C++ program, what happens when b = &d1 and then b->show_data() is called — with the function NOT being virtual?",
    code: `#include <iostream>
using namespace std;

class base_class {
   protected: int b;
   public:
      base_class(int b1) { b = b1; }
      void show_data() {
         cout << "Base: " << b << endl;
      }
};

class derived_class : public base_class {
   private: int d;
   public:
      derived_class(int b1, int d1) : base_class(b1) { d = d1; }
      void show_data() {
         cout << "Derived: " << b << " " << d << endl;
      }
};

int main() {
   base_class b_obj(5);
   derived_class d_obj(10, 15);
   base_class *b = &d_obj;
   b->show_data();
   return 0;
}`,
    options: [
      "Derived: 10 15 (because the actual object is derived_class)",
      "Base: 10 (because static binding resolves based on pointer type)",
      "Base: 5 (wrong object is used)",
      "Undefined behavior: base pointer to derived object"
    ],
    answer: 1,
    explanation: "Without virtual, binding is static — determined at compile time based on pointer type. b is base_class*, so the compiler calls base_class::show_data(). The actual object is d_obj with b=10 (set via base_class(10)). So it prints 'Base: 10'. The derived d member (15) is not printed. Adding virtual would change the behavior to print 'Derived: 10 15'."
  },
  {
    id: 44,
    section: "Tricky Edge Cases",
    type: "Concept",
    lang: "C++",
    text: "What does the this keyword in C++ represent, and what is its type for a person object?",
    code: `class person {
   private:
      char name[10];
      int age;
   public:
      void put_data() {
         cout << "Address: " << this << endl;
         cout << name << endl << age << endl;
      }
      person& elder(person& p) {
         if(p.age > age) return p;
         else            return *this;
      }
};`,
    options: [
      "this is a person object that stores a copy of the current instance",
      "this is a constant pointer of type person* const, pointing to the current object",
      "this is a reference to the current object",
      "this is a void* pointer that can be cast to any type"
    ],
    answer: 1,
    explanation: "In C++, 'this' is an implicit constant pointer of type ClassName* const (for non-const member functions). For person, this is 'person* const'. It points to the current object and cannot be reassigned (it's const). *this dereferences it to get the actual object. 'return *this' returns the current object by reference. 'cout << this' prints the memory address. this is NOT a reference."
  },
  {
    id: 45,
    section: "Tricky Edge Cases",
    type: "Output Prediction",
    lang: "Java",
    text: "What is the output of this Java program testing method overloading (compile-time polymorphism)?",
    code: `class Calculator {
    int add(int a, int b) {
        System.out.println("int add");
        return a + b;
    }
    double add(double a, double b) {
        System.out.println("double add");
        return a + b;
    }
    int add(int a, int b, int c) {
        System.out.println("three-arg add");
        return a + b + c;
    }
}

public class Main {
    public static void main(String[] args) {
        Calculator calc = new Calculator();
        System.out.println(calc.add(2, 3));
        System.out.println(calc.add(2.0, 3.0));
        System.out.println(calc.add(1, 2, 3));
    }
}`,
    options: [
      "int add / 5 / double add / 5.0 / three-arg add / 6",
      "double add / 5.0 / double add / 5.0 / int add / 6",
      "int add / 5 / int add / 5 / three-arg add / 6",
      "Compilation error: method overloading not allowed in Java"
    ],
    answer: 0,
    explanation: "Java supports method overloading (compile-time polymorphism). calc.add(2, 3) → both args are int → add(int, int) → 'int add' / 5. calc.add(2.0, 3.0) → both double → add(double, double) → 'double add' / 5.0. calc.add(1, 2, 3) → three ints → add(int, int, int) → 'three-arg add' / 6. Overloading (same class, different signatures) differs from overriding (inheritance)."
  },

  // ── SECTION J: Advanced / Mixed Concepts (Q46–Q50) ──
  {
    id: 46,
    section: "Advanced / Mixed Concepts",
    type: "Output Prediction",
    lang: "C++",
    text: "If t1 = time(12, 34, 56) and t2 = time(10, 26, 20), what does t3.put_time() print after time t3 = t1.add_time(t2)?",
    code: `class time {
   private: int h, m, s;
   public:
      time() { h = m = s = 0; }
      time(int h1, int m1, int s1) { h = h1; m = m1; s = s1; }
      time(time& t) { h = t.h; m = t.m; s = t.s; }
      time add_time(time t2) {
         time t;
         t.s = s + t2.s;
         if(t.s >= 60) { t.m += 1; t.s -= 60; }
         t.m += m + t2.m;
         if(t.m >= 60) { t.h += 1; t.m -= 60; }
         t.h += h + t2.h;
         return t;
      }
      void put_time() { cout << h << ":" << m << ":" << s << endl; }
};`,
    options: [
      "23:1:16",
      "22:60:76",
      "23:0:76",
      "0:0:0"
    ],
    answer: 0,
    explanation: "Seconds: 56 + 20 = 76. Since 76 >= 60: carry 1 minute, s = 76 - 60 = 16. Minutes: 1(carry) + 34 + 26 = 61. Since 61 >= 60: carry 1 hour, m = 61 - 60 = 1. Hours: 1(carry) + 12 + 10 = 23. Since 23 < 24: no rollover. Result: 23:1:16."
  },
  {
    id: 47,
    section: "Advanced / Mixed Concepts",
    type: "Output Prediction",
    lang: "C++",
    text: "What is the output of this C++ dynamic memory allocation with objects? (Input: 10 20 30)",
    code: `#include <iostream>
using namespace std;

class array {
   private: int *a; int size;
   public:
      array() { size = 0; a = new int[0]; }
      array(int n) { size = n; a = new int[size]; }
      void get_array() { for(int i=0; i<size; i++) cin >> a[i]; }
      void put_array() { for(int i=0; i<size; i++) cout << a[i] << endl; }
};

int main() {
   array a1;
   int n = 3;
   a1 = array(n);   // dynamic initialization
   // Input: 10 20 30
   a1.get_array();
   a1.put_array();
   return 0;
}`,
    options: [
      "10 / 20 / 30 (each on separate line)",
      "10 20 30 (on one line)",
      "Garbage values — dynamic initialization doesn't work this way",
      "Compilation error: cannot assign a temporary object to a1"
    ],
    answer: 0,
    explanation: "array(n) creates a temporary with size=3 and new int[3]. Assignment a1 = array(n) copies the object (memberwise). After assignment, a1.size=3. get_array() reads into a[0..2]. put_array() prints each element on a separate line (because endl is used after each). Note: shallow copy issue exists here, but it works in practice since the temporary's memory isn't immediately freed."
  },
  {
    id: 48,
    section: "Advanced / Mixed Concepts",
    type: "Concept",
    lang: "Java",
    text: "What is a key behavioral difference between 'Payment creditCardPayment = new CreditCard(...)' and 'CreditCard cc = new CreditCard(...)' in Java?",
    code: `interface Payment { void makePayment(double amount); }

class CreditCard implements Payment {
    private String cardNumber;
    public CreditCard(String n) { this.cardNumber = n; }
    public void makePayment(double amount) {
        System.out.println("Card: " + amount);
    }
    public String getCardNumber() { return cardNumber; }
}

public class Main {
    public static void main(String[] args) {
        Payment p = new CreditCard("1234");
        CreditCard cc = new CreditCard("5678");
        p.makePayment(50.0);
        cc.makePayment(100.0);
        // System.out.println(p.getCardNumber());    // Line X
        System.out.println(cc.getCardNumber());
    }
}`,
    options: [
      "Both are identical; no difference in accessible methods",
      "p can call makePayment() only (interface methods); cc can call both makePayment() and getCardNumber()",
      "p cannot call makePayment() because Payment is an interface",
      "Line X would compile fine because p refers to a CreditCard object"
    ],
    answer: 1,
    explanation: "When declared as 'Payment p', the compile-time type is Payment (the interface). The compiler only allows calling methods defined in Payment. getCardNumber() is NOT in Payment, so Line X would be a compilation error — even though at runtime p IS a CreditCard. cc has compile-time type CreditCard, so all public methods are accessible. To call getCardNumber() via p, you'd need to cast: ((CreditCard)p).getCardNumber()."
  },
  {
    id: 49,
    section: "Advanced / Mixed Concepts",
    type: "Output Prediction",
    lang: "Java",
    text: "The following Java program tests @Override and method hiding. What is the output?",
    code: `class Animal {
    public void sound() {
        System.out.println("Generic animal sound");
    }
    public static void staticSound() {
        System.out.println("Animal static sound");
    }
}

class Dog extends Animal {
    @Override
    public void sound() {
        System.out.println("Woof");
    }
    public static void staticSound() {
        System.out.println("Dog static sound");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        a.sound();
        a.staticSound();
    }
}`,
    options: [
      "Woof / Dog static sound",
      "Generic animal sound / Animal static sound",
      "Woof / Animal static sound",
      "Compilation error: static method cannot be overridden"
    ],
    answer: 2,
    explanation: "sound() is an instance method overridden in Dog. Java uses dynamic dispatch for instance methods: a.sound() dispatches to Dog.sound() at runtime → 'Woof'. staticSound() is a static method. Static methods are NOT polymorphically overridden — they are HIDDEN. a.staticSound() is resolved at compile time based on a's declared type (Animal) → 'Animal static sound'. This is a critical difference: instance methods use runtime dispatch; static methods use compile-time resolution."
  },
  {
    id: 50,
    section: "Advanced / Mixed Concepts",
    type: "Output Prediction",
    lang: "C++",
    text: "This C++ program tests understanding of object slicing. What is the output?",
    code: `#include <iostream>
using namespace std;

class Base {
   protected: int b;
   public:
      Base(int b1) : b(b1) {}
      virtual void show() {
         cout << "Base: " << b << endl;
      }
};

class Derived : public Base {
   private: int d;
   public:
      Derived(int b1, int d1) : Base(b1), d(d1) {}
      void show() override {
         cout << "Derived: " << b << " " << d << endl;
      }
};

void printByValue(Base obj) {   // takes Base by VALUE
   obj.show();
}

int main() {
   Derived der(10, 20);
   der.show();
   printByValue(der);   // object slicing occurs here
   return 0;
}`,
    options: [
      "Derived: 10 20 / Derived: 10 20",
      "Derived: 10 20 / Base: 10",
      "Base: 10 / Base: 10",
      "Derived: 10 20 / Compilation error at printByValue(der)"
    ],
    answer: 1,
    explanation: "der.show() — virtual dispatch on a Derived object → 'Derived: 10 20'. printByValue(der) — function takes Base by VALUE. When der (Derived) is copied into the Base parameter, object slicing occurs: only the Base subobject is copied; the Derived part (including d and vtable pointer to Derived::show) is sliced off. Inside printByValue, obj is a pure Base with b=10. Even with virtual functions, obj.show() calls Base::show() → 'Base: 10'. Object slicing is a classic C++ pitfall."
  }
];

/* ====================================================
   STATE
   ==================================================== */
let currentQ     = 0;
let userAnswers  = new Array(50).fill(null);   // null | 0|1|2|3
let skippedQs    = new Set();
let score        = 0;
let timerInterval = null;
let secondsLeft  = 90 * 60;
let isReviewMode = false;
let quizStartTime = null;
let secondsUsed  = 0;

/* ====================================================
   PARTICLES
   ==================================================== */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W = window.innerWidth, H = window.innerHeight;
  canvas.width = W; canvas.height = H;

  const PARTICLE_COUNT = 60;
  const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    r: Math.random() * 1.5 + 0.5,
    alpha: Math.random() * 0.5 + 0.1
  }));

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(56,189,248,${p.alpha})`;
      ctx.fill();
    });
    // Draw faint connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(56,189,248,${0.08 * (1 - dist / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();

  window.addEventListener('resize', () => {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W; canvas.height = H;
  });
}

/* ====================================================
   SCREEN SWITCHING
   ==================================================== */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

/* ====================================================
   TIMER
   ==================================================== */
function startTimer() {
  quizStartTime = Date.now();
  timerInterval = setInterval(() => {
    secondsLeft--;
    if (secondsLeft <= 0) {
      clearInterval(timerInterval);
      secondsLeft = 0;
      finishQuiz();
    }
    updateTimerDisplay();
    // Turn red at last 5 minutes
    const wrap = document.getElementById('timer-wrap');
    if (secondsLeft <= 300) wrap.style.color = 'var(--red)';
    else wrap.style.color = '';
  }, 1000);
  updateTimerDisplay();
}

function updateTimerDisplay() {
  const m = Math.floor(secondsLeft / 60);
  const s = secondsLeft % 60;
  document.getElementById('timer-display').textContent =
    `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}m ${s}s`;
}

/* ====================================================
   SCORE CALCULATION
   ==================================================== */
function calcScore() {
  let s = 0;
  let correct = 0, wrong = 0, skipped = 0;
  userAnswers.forEach((ans, i) => {
    if (ans === null) { skipped++; }
    else if (ans === QUESTIONS[i].answer) { correct++; s += 1; }
    else { wrong++; s -= 0.25; }
  });
  return { score: s, correct, wrong, skipped };
}

/* ====================================================
   RENDER QUESTION
   ==================================================== */
function renderQuestion(idx) {
  const q = QUESTIONS[idx];
  currentQ = idx;

  // Meta
  document.getElementById('q-current').textContent = idx + 1;
  document.getElementById('q-num-label').textContent = `Q${idx + 1}`;
  document.getElementById('q-type-badge').textContent = q.type;
  document.getElementById('q-lang-badge').textContent = q.lang;
  document.getElementById('q-lang-badge').style.background =
    q.lang === 'C++' ? 'rgba(56,189,248,0.15)' : 'rgba(251,146,60,0.15)';
  document.getElementById('q-lang-badge').style.color =
    q.lang === 'C++' ? 'var(--cpp-color)' : 'var(--java-color)';
  document.getElementById('section-label').textContent = q.section;
  document.getElementById('code-lang-tag').textContent = q.lang;

  // Progress bar
  const pct = ((idx + 1) / 50) * 100;
  document.getElementById('progress-bar').style.width = pct + '%';
  document.getElementById('progress-glow').style.left = `calc(${pct}% - 6px)`;

  // Question text
  document.getElementById('q-text').textContent = q.text;

  // Code block
  const codeEl = document.getElementById('code-content');
  codeEl.textContent = q.code;

  // Options
  const optIds = ['opt-a', 'opt-b', 'opt-c', 'opt-d'];
  const btns = document.querySelectorAll('.option-btn');
  optIds.forEach((id, i) => {
    document.getElementById(id).textContent = q.options[i];
  });

  // Reset option states
  btns.forEach(btn => {
    btn.classList.remove('selected', 'correct', 'wrong');
    btn.disabled = false;
  });

  // Explanation panel
  const panel = document.getElementById('explanation-panel');
  panel.style.display = 'none';

  // If already answered, show state
  const userAns = userAnswers[idx];
  if (userAns !== null) {
    showAnswerFeedback(userAns, q.answer, q.explanation, false);
  }

  // Review mode: always show answer
  if (isReviewMode) {
    showAnswerFeedback(userAns, q.answer, q.explanation, false);
    btns.forEach(btn => btn.disabled = true);
  }

  // Update footer counters
  updateCounters();

  // Update map
  buildMap();
}

/* ====================================================
   ANSWER FEEDBACK
   ==================================================== */
function showAnswerFeedback(chosen, correct, explanation, animate) {
  const btns = document.querySelectorAll('.option-btn');

  // Mark correct answer always green
  btns[correct].classList.add('correct');

  if (chosen !== null && chosen !== correct) {
    btns[chosen].classList.add('wrong');
  }
  if (chosen !== null) {
    btns[chosen].classList.add('selected');
  }

  // Disable all buttons
  btns.forEach(btn => btn.disabled = true);

  // Show explanation
  const panel = document.getElementById('explanation-panel');
  panel.style.display = 'block';

  const icon = document.getElementById('exp-icon');
  const title = document.getElementById('exp-title');

  if (chosen === null) {
    icon.textContent = '—';
    title.textContent = 'Skipped';
    panel.className = 'explanation-panel skip';
  } else if (chosen === correct) {
    icon.textContent = '✓';
    title.textContent = 'Correct! +1';
    panel.className = 'explanation-panel correct';
  } else {
    icon.textContent = '✗';
    title.textContent = 'Incorrect! −0.25';
    panel.className = 'explanation-panel wrong';
  }

  document.getElementById('exp-text').textContent = explanation;
}

/* ====================================================
   COUNTERS & LIVE SCORE
   ==================================================== */
function updateCounters() {
  let answered = 0, skipped = 0;
  userAnswers.forEach((a, i) => {
    if (a !== null) answered++;
    else if (skippedQs.has(i)) skipped++;
  });
  document.getElementById('answered-count').textContent = answered;
  document.getElementById('skipped-count').textContent = skipped;

  const { score } = calcScore();
  document.getElementById('live-score').textContent = score.toFixed(2);
}

/* ====================================================
   QUESTION MAP
   ==================================================== */
function buildMap() {
  const grid = document.getElementById('map-grid');
  grid.innerHTML = '';
  QUESTIONS.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'map-dot';
    dot.textContent = i + 1;

    if (i === currentQ) dot.classList.add('current');
    else if (userAnswers[i] !== null) {
      if (isReviewMode || userAnswers[i] === QUESTIONS[i].answer) {
        dot.classList.add(userAnswers[i] === QUESTIONS[i].answer ? 'answered-correct' : 'answered-wrong');
      } else {
        dot.classList.add('answered-wrong');
      }
      if (!isReviewMode) {
        // During quiz, just show as answered (not correct/wrong reveal)
        dot.classList.remove('answered-correct', 'answered-wrong');
        dot.classList.add('answered-correct'); // show as "answered" (blue-ish)
        dot.style.background = 'var(--accent-dim)';
        dot.style.borderColor = 'var(--accent)';
        dot.style.color = 'var(--accent)';
      }
    } else if (skippedQs.has(i)) {
      dot.classList.add('skipped');
    }

    dot.addEventListener('click', () => {
      renderQuestion(i);
      closeMap();
    });
    grid.appendChild(dot);
  });
}

function openMap() {
  document.getElementById('question-map').classList.add('open');
  document.getElementById('map-overlay').classList.add('visible');
  buildMap();
}
function closeMap() {
  document.getElementById('question-map').classList.remove('open');
  document.getElementById('map-overlay').classList.remove('visible');
}

/* ====================================================
   COPY CODE BUTTON
   ==================================================== */
function initCopyBtn() {
  document.getElementById('copy-btn').addEventListener('click', () => {
    const code = document.getElementById('code-content').textContent;
    navigator.clipboard.writeText(code).then(() => {
      const btn = document.getElementById('copy-btn');
      btn.querySelector('span').textContent = 'Copied!';
      setTimeout(() => { btn.querySelector('span').textContent = 'Copy'; }, 1500);
    });
  });
}

/* ====================================================
   RESULTS SCREEN
   ==================================================== */
function showResults() {
  showScreen('results-screen');
  secondsUsed = quizStartTime ? Math.floor((Date.now() - quizStartTime) / 1000) : 0;

  const { score, correct, wrong, skipped } = calcScore();

  // Final score ring
  const ring = document.getElementById('ring-fill');
  const pct = Math.max(0, Math.min(1, correct / 50));
  // Circumference = 2 * PI * 80 ≈ 502
  const offset = 502 - pct * 502;
  setTimeout(() => { ring.style.strokeDashoffset = offset; }, 100);

  document.getElementById('final-score').textContent = score.toFixed(2);
  document.getElementById('r-correct').textContent = correct;
  document.getElementById('r-wrong').textContent = wrong;
  document.getElementById('r-skip').textContent = skipped;
  document.getElementById('r-time').textContent = formatTime(secondsUsed);

  // Grade
  const gradeEl = document.getElementById('grade-badge');
  const trophy = document.getElementById('trophy-icon');
  const resTitle = document.getElementById('results-title');
  const resSub = document.getElementById('results-subtitle');

  if (score >= 45) {
    gradeEl.textContent = '⭐ Excellent — Complete Mastery';
    gradeEl.className = 'grade-badge excellent';
    trophy.textContent = '🏆';
    resTitle.textContent = 'Outstanding!';
    resSub.textContent = 'You have completely mastered OOP concepts.';
  } else if (score >= 35) {
    gradeEl.textContent = '✅ Strong — Solid Understanding';
    gradeEl.className = 'grade-badge strong';
    trophy.textContent = '🥈';
    resTitle.textContent = 'Well Done!';
    resSub.textContent = 'Solid understanding with minor gaps to address.';
  } else if (score >= 25) {
    gradeEl.textContent = '📘 Moderate — Needs Practice';
    gradeEl.className = 'grade-badge moderate';
    trophy.textContent = '📚';
    resTitle.textContent = 'Good Effort!';
    resSub.textContent = 'Conceptual grasp is there — keep practicing!';
  } else if (score >= 15) {
    gradeEl.textContent = '⚠️ Needs Work — Review Core OOP';
    gradeEl.className = 'grade-badge needswork';
    trophy.textContent = '💪';
    resTitle.textContent = 'Keep Going!';
    resSub.textContent = 'Review the core OOP principles and try again.';
  } else {
    gradeEl.textContent = '🔄 Restart — Fundamental Review';
    gradeEl.className = 'grade-badge weak';
    trophy.textContent = '📖';
    resTitle.textContent = 'More Study Needed';
    resSub.textContent = 'A fundamental review is recommended before retrying.';
  }

  // Section breakdown
  const sections = {};
  QUESTIONS.forEach((q, i) => {
    if (!sections[q.section]) sections[q.section] = { correct: 0, total: 0 };
    sections[q.section].total++;
    if (userAnswers[i] === q.answer) sections[q.section].correct++;
  });

  const breakdown = document.getElementById('section-breakdown');
  let html = '<div class="breakdown-title">Performance by Section</div>';
  Object.entries(sections).forEach(([name, { correct, total }]) => {
    const pct = (correct / total) * 100;
    html += `
      <div class="breakdown-row">
        <div class="bd-label">${name}</div>
        <div class="bd-bar-wrap"><div class="bd-bar" style="width:0%" data-pct="${pct}"></div></div>
        <div class="bd-score">${correct}/${total}</div>
      </div>`;
  });
  breakdown.innerHTML = html;

  // Animate bars
  setTimeout(() => {
    breakdown.querySelectorAll('.bd-bar').forEach(bar => {
      bar.style.width = bar.dataset.pct + '%';
    });
  }, 200);
}

/* ====================================================
   FINISH QUIZ
   ==================================================== */
function finishQuiz() {
  clearInterval(timerInterval);
  secondsUsed = quizStartTime ? Math.floor((Date.now() - quizStartTime) / 1000) : 0;
  closeMap();
  showResults();
}

/* ====================================================
   RESET / RESTART
   ==================================================== */
function restartQuiz() {
  currentQ = 0;
  userAnswers = new Array(50).fill(null);
  skippedQs = new Set();
  score = 0;
  secondsLeft = 90 * 60;
  isReviewMode = false;
  quizStartTime = null;
  secondsUsed = 0;
  clearInterval(timerInterval);

  // Remove review class
  document.getElementById('quiz-screen').classList.remove('review-mode');

  // Restore header
  const existingBadge = document.querySelector('.review-badge');
  if (existingBadge) existingBadge.remove();

  document.getElementById('timer-wrap').style.color = '';

  showScreen('welcome-screen');
}

/* ====================================================
   REVIEW MODE
   ==================================================== */
function enterReviewMode() {
  isReviewMode = true;
  currentQ = 0;

  showScreen('quiz-screen');
  document.getElementById('quiz-screen').classList.add('review-mode');

  // Add review badge in header
  if (!document.querySelector('.review-badge')) {
    const badge = document.createElement('span');
    badge.className = 'review-badge';
    badge.textContent = 'REVIEW MODE';
    document.querySelector('.header-left').appendChild(badge);
  }

  renderQuestion(0);
}

/* ====================================================
   NAVIGATION
   ==================================================== */
function goNext() {
  if (currentQ < 49) renderQuestion(currentQ + 1);
}
function goPrev() {
  if (currentQ > 0) renderQuestion(currentQ - 1);
}
function skipQuestion() {
  skippedQs.add(currentQ);
  updateCounters();
  buildMap();
  if (currentQ < 49) renderQuestion(currentQ + 1);
}

/* ====================================================
   INIT
   ==================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initCopyBtn();

  // Start quiz
  document.getElementById('btn-start').addEventListener('click', () => {
    showScreen('quiz-screen');
    renderQuestion(0);
    startTimer();
  });

  // Option buttons
  document.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (isReviewMode) return;
      const idx = parseInt(btn.dataset.idx);
      const q = QUESTIONS[currentQ];

      // If already answered, ignore
      if (userAnswers[currentQ] !== null) return;

      userAnswers[currentQ] = idx;
      skippedQs.delete(currentQ);

      showAnswerFeedback(idx, q.answer, q.explanation, true);
      updateCounters();
      buildMap();
    });
  });

  // Nav buttons
  document.getElementById('btn-next').addEventListener('click', goNext);
  document.getElementById('btn-prev').addEventListener('click', goPrev);
  document.getElementById('btn-skip').addEventListener('click', skipQuestion);

  // Map toggle
  document.getElementById('map-toggle').addEventListener('click', openMap);
  document.getElementById('map-close').addEventListener('click', closeMap);
  document.getElementById('map-overlay').addEventListener('click', closeMap);

  // Submit quiz
  document.getElementById('btn-finish').addEventListener('click', () => {
    closeMap();
    if (confirm('Are you sure you want to submit the quiz?')) {
      finishQuiz();
    }
  });

  // Results buttons
  document.getElementById('btn-review').addEventListener('click', enterReviewMode);
  document.getElementById('btn-restart').addEventListener('click', restartQuiz);

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    const screen = document.querySelector('.screen.active');
    if (!screen || screen.id !== 'quiz-screen') return;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); goNext(); }
    if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   { e.preventDefault(); goPrev(); }
    if (e.key === 's' || e.key === 'S') { e.preventDefault(); skipQuestion(); }
    if (['a','A','1'].includes(e.key)) document.querySelector('[data-idx="0"]')?.click();
    if (['b','B','2'].includes(e.key)) document.querySelector('[data-idx="1"]')?.click();
    if (['c','C','3'].includes(e.key)) document.querySelector('[data-idx="2"]')?.click();
    if (['d','D','4'].includes(e.key)) document.querySelector('[data-idx="3"]')?.click();
  });
});
