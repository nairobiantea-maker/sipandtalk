async function submitTea() {

    const tea =
    document.getElementById("tea").value;

    const image =
    document.getElementById("image").files[0];

    const formData =
    new FormData();

    formData.append("tea", tea);

    if (image) {
        formData.append("image", image);
    }

    try {

        const response =
        await fetch(
            "/api/submissions",
            {
                method: "POST",
                body: formData
            }
        );

        const data =
        await response.json();

        if (data.success) {

            document.getElementById(
                "result"
            ).innerHTML =
            "Tea submitted successfully!";

            document.getElementById(
                "tea"
            ).value = "";

            document.getElementById(
                "image"
            ).value = "";

        } else {

            document.getElementById(
                "result"
            ).innerHTML =
            data.message;

        }

    } catch (error) {

        console.error(error);

        document.getElementById(
            "result"
        ).innerHTML =
        "Error submitting tea";

    }
}