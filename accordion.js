
function accordionClick(section) {

     console.log(section);

    let sections = document.getElementsByClassName("accordion-section");

  for(let i = 0; i < sections.length; i++)
    {
        sections[i].style.display = "none";
    }

     if(sections[section - 1].style.display == "block")
    {
        sections[section - 1].style.display = "none";
    }
    else
    {
        sections[section - 1].style.display = "block";
    }
}
              