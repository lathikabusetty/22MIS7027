const API_URL =
  "http://4.224.186.213/evaluation-service/notifications";

const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJsYXRoaWthYnVzZXR0eUBnbWFpbC5jb20iLCJleHAiOjE3Nzg5MzIxMzEsImlhdCI6MTc3ODkzMTIzMSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjY3ZWRjOTU4LTdmN2EtNDA2Mi04OTc5LTNkNGRjNjEwN2JlMCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImxhdGhpa2FidXNldHR5Iiwic3ViIjoiMTAxNWVhOGQtZDYwMi00MGRiLTg0NDItMjk0ZTEzNGI2ZDk2In0sImVtYWlsIjoibGF0aGlrYWJ1c2V0dHlAZ21haWwuY29tIiwibmFtZSI6ImxhdGhpa2FidXNldHR5Iiwicm9sbE5vIjoiMjJtaXM3MDI3IiwiYWNjZXNzQ29kZSI6IlNmRnVXZyIsImNsaWVudElEIjoiMTAxNWVhOGQtZDYwMi00MGRiLTg0NDItMjk0ZTEzNGI2ZDk2IiwiY2xpZW50U2VjcmV0Ijoibll3QWZUVFdzWHZXeFRqZCJ9.7gpeAXmOGeRz5ZLRnsn4hQwGKKfnF26cAwyzCWeX2bU";

export const fetchNotifications = async () => {
  try {
    const response = await fetch(API_URL, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    console.log(data);

    return data.notifications || [];
  } catch (error) {
    console.error(error);
    return [];
  }
};