$(document).ready(function() {
  // Hide botanic names and images initially
  $('.botanic').hide();
  $('.imgdiv').hide();

  // Mouseover / mouseout for headings
  $('h1, h2').mouseover(function() {
    $(this).css('color', '#e67e22');
  }).mouseout(function() {
    $(this).css('color', '');
  });

  // Click event for flowers
  $('.flower').click(function() {
    $('.botanic').hide();
    $(this).children('.botanic').show();
  });

  // Hover event for .pic spans (Aster, Carnation, Lily)
  $('.pic').hover(function(evt) {
    const imgId = '#' + $(this).attr('title');
    const x = evt.pageX + 150;
    const y = evt.pageY;
    $(imgId).css({ top: y, left: x }).fadeIn(200);
  }, function() {
    const imgId = '#' + $(this).attr('title');
    $(imgId).fadeOut(200);
  });

  // Keypress event to jump to flower by first letter
  $(document).keypress(function(evt) {
    const keyPressed = String.fromCharCode(evt.which).toLowerCase();
    window.location = "#" + keyPressed;
  });
});
