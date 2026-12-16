$(function () {
  $(".pet-card").hide().each(function (i) {
    $(this).delay(i * 130).fadeIn(450);
  });

  $(".choose-pet").on("click", function () {
    $("#pet").val($(this).data("pet"));
    $("html, body").animate({ scrollTop: $("#application").offset().top - 20 }, 500);
    $("#pet").addClass("border-success");
    setTimeout(() => $("#pet").removeClass("border-success"), 1200);
  });

  function getRecords() {
    return JSON.parse(localStorage.getItem("pawfectApplications") || "[]");
  }

  function showRecords() {
    const records = getRecords();
    const $list = $("#records").empty();
    if (!records.length) {
      $list.html('<p class="text-muted">No applications submitted yet.</p>');
      return;
    }
    records.slice().reverse().forEach((r) => {
      $("<div>", { class: "record" }).append(
        $("<strong>").text(r.name + " — " + r.pet),
        $("<small>").text(r.email + " · " + r.phone + " · " + r.home),
        $("<small>").text("Comfortable with: " + (r.types.length ? r.types.join(", ") : "Not specified")),
        $("<small>").text("Reason: " + r.reason)
      ).hide().appendTo($list).slideDown(250);
    });
  }

  $("#adoptionForm").on("submit", function (event) {
    event.preventDefault();
    const form = this;
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      $("#formMessage").text("Please complete all required fields correctly.").css("color", "#a33");
      form.reportValidity();
      return;
    }

    const photo = $("#photo")[0].files[0];
    const record = {
      name: $("#fullName").val().trim(),
      email: $("#email").val().trim(),
      phone: $("#phone").val().trim(),
      pet: $("#pet").val(),
      types: $('input[name="types"]:checked').map(function () { return this.value; }).get(),
      home: $("#home").val(),
      reason: $("#reason").val().trim(),
      photoName: photo ? photo.name : "No photo uploaded",
      submitted: new Date().toLocaleString()
    };

    const records = getRecords();
    records.push(record);
    localStorage.setItem("pawfectApplications", JSON.stringify(records));
    $("#formMessage").text("Application submitted successfully!").css("color", "#47734e");
    this.reset();
    form.classList.remove("was-validated");
    showRecords();
    $("html, body").animate({ scrollTop: $(".saved-section").offset().top - 20 }, 500);
  });

  $("#clearRecords").on("click", function () {
    if (confirm("Delete all applications saved in this browser?")) {
      localStorage.removeItem("pawfectApplications");
      showRecords();
      $("#formMessage").text("Saved demo records cleared.").css("color", "#47734e");
    }
  });

  showRecords();
});
