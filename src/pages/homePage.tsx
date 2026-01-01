import Pong from "@/Apps/Pong/App";
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function HomePage(){

    const [isOpen, setIsOpen] = useState(false);


    return(
        <>
      <Button variant="outline" onDoubleClick={() => setIsOpen(true)}>
      Button
      </Button>
      {isOpen && <Pong onClose={() => setIsOpen(false)} />}
      </>
);

}
