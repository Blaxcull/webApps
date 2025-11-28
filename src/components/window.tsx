
export default function Window({ Component}: {Component: React.ReactNode}) {

    function startDrag(e: React.MouseEvent<HTMLDivElement, MouseEvent>) {

        const target = document.getElementById("window");

        if (!target) return;
        target.classList.add("active");

        // Get cursor offset relative to top-left corner of element
        const rect = target.getBoundingClientRect();
        const shiftX = e.clientX - rect.left;
        const shiftY = e.clientY - rect.top;

        // make sure element can move freely
        target.style.position = "absolute";
        target.style.zIndex = "1000";

        function onMouseMove(e: MouseEvent) {
            if (!target) return;
            target.style.left = e.clientX - shiftX + "px";
            target.style.top = e.pageY - shiftY + "px";
        }

        // attach listeners while dragging
        document.addEventListener("mousemove", onMouseMove);


    // when mouse released → stop dragging
    function onMouseUp() {
        if (!target) return;
        target.classList.remove("active");
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);

    }

    document.addEventListener("mouseup", onMouseUp);

    // prevent text selection while dragging
    e.preventDefault();
    }





    return (
        <div id="window" className="relative w-96 h-96 border-2 border-black">
        <div className="h-9 bg-black cursor-move"


        onMouseDown={(e) => startDrag(e)}


        >
      </div>
     <div className="">
      {Component}
    </div>
      </div>
  );
}


