import http from "@/utils/request";

const url = "http://localhost:3000";

export default {
  updateIconFileLocally(repo: string, icon: any) {
    return http(`${url}/icon`, {
      method: "put",
      data: {
        repo: repo,
        icon: icon,
        path: "app-icon.png",
      },
    });
  },
  updateFileContentLocally(repo: string, path: string, content: any) {
    return http(`${url}/contents`, {
      method: "put",
      data: {
        repo: repo,
        path: path,
        content: content
      },
    });
  },
  createAPK(repo: string, path: string) {
    return http(`${url}/apk`, {
      method: "put",
      data: {
        repo: repo,
        path: path
      },
    });
  },
};
