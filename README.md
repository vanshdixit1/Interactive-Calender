# 🗓️ Interactive Wall Calendar Component

A polished, fully responsive, and highly interactive React component inspired by physical wall calendars. Built carefully with plain CSS and Vite + React to focus purely on strong frontend engineering fundamentals, layout constraints, and detailed micro-interactions.

## 🎨 Architectural & Design Choices

In building this application, a series of deliberate design and UX decisions were made to set this calendar apart while strictly avoiding "bloatware" or unnecessarily complex code logic:

1. **Physical "Paper Page" Emulation & Binder Rings:**
   - Instead of basic boxes, the core container mimics real suspended paper. The **binder rings** at the top are constructed entirely using raw vanilla CSS (manipulating `box-shadow` depth and `linear-gradient` shading). 
   - When paging through months, a `rotateX` CSS animation flips the calendar card underneath the binder rings on a 3D hinge, exactly mimicking the physical turning of a calendar page without breaking layout context.

2. **Zero-Scroll Container Guarantee:** 
   - A critical usability focus was making sure the dashboard doesn't force vertical scrolling. Heights, paddings, and the core bounding container (`max-width: 720px`) are highly constrained to comfortably fit standard layout viewports. 
   - The custom rendering logic inherently enforces **exactly 6 rows (42 days)** rendering per grid view. This prevents the physical height of the app from snapping, jittering, or shrinking between short months and long months, keeping things statically aligned.

3. **Dynamic Thematic Assets:** 
   - The prominent hero image is not static. Depending on the exact month of the newly viewed grid, the front-end maps through an array of carefully curated, high-resolution Unsplash images representing accurate seasonal aesthetics (e.g. Frost and snow for January, blossoming flowers for May, golden autumn leaves for October). 

4. **Neo-Glassmorphism & Micro-animations:** 
   - The application `body` utilizes an animated CSS mesh gradient underneath a `backdrop-filter: blur(30px)` frosted glass overlay on the exact calendar card.
   - Hovering over individual dates dynamically activates subtle levitating `translateY` movements and soft glows, maintaining intense interactivity over static designs.

5. **Integrated Free-form Notepad:** 
   - Stripped away from complex object arrays, the notes section was refined into a completely fluid, transparent `<textarea>`. It precisely synchronizes its `line-height` with the `repeating-linear-gradient` ruled background layout behind it, behaving seamlessly like real lined paper! It automatically switches notes dynamically depending on day ranges you click.

***

## 🚀 How to Run Locally

Because the component was modeled using purely Vite, React, standard libraries, and CSS, launching it locally is incredibly lightweight:

1. Ensure you have [Node.js](https://nodejs.org/) installed on your machine.
2. Clone or download this project folder (`Interactive calender`).
3. Open your terminal/command prompt and navigate into the project directory:
   ```bash
   cd "Interactive calender"
   ```
4. Install the required Node modules (like `date-fns` for the time logic):
   ```bash
   npm install
   ```
5. Spin up the Vite development server:
   ```bash
   npm run dev
   ```
6. Open your browser and navigate to the locally hosted development port, typically **`http://localhost:5173/`**.
