

// PRELOADER JS
window.addEventListener('load', ()=>{
	document.querySelector('body').classList.add('loaded')
})

// ENABLE BOOTSTRAP 5 TOOLTIP
var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-toggle="tooltip"]'))
var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
  return new bootstrap.Tooltip(tooltipTriggerEl, {
	placement: 'bottom'
  })
})

// sidebar menu clicking event
// if has child
const listItem = document.querySelectorAll('.sidebar-menu ul li')
listItem.forEach(item => {
	if (item.contains(item.querySelector('ul'))) {
		item.classList.add('has-child');
		let btn = document.createElement('BUTTON');
		item.appendChild(btn);
	}

});

const sidebarMenuLink = document.querySelectorAll(
	".sidebar-menu ul li.has-child"
);
const resBar = document.querySelectorAll(
	".sidebar-slide-overlay, .humberger-bar"
);
const resBarLink = document.querySelectorAll(
	".sidebar-menu ul li:not(.has-child)"
);

sidebarMenuLink.forEach((link) => {
	link.addEventListener("click", () => {
		let submenu = document.querySelector(".submenu");
		link.classList.toggle("active");
		submenu.classList.toggle("active");
		if (submenu.style.maxHeight) {
			submenu.style.maxHeight = null;
		} else {
			submenu.style.maxHeight = submenu.scrollHeight + 10 + "px";
		}
	});
});
resBar.forEach((btn) => {
	btn.addEventListener("click", () => {
		sidebarMenuAction();
	});
});
resBarLink.forEach((link) => {
	link.addEventListener("click", () => {
		sidebarMenuAction();
	});
});
function sidebarMenuAction() {
	for (let i = 0; i < resBar.length; i++) {
		resBar[i].classList.toggle("active");
	}
	document.querySelector(".sidebar-slide").classList.toggle("active");
}


