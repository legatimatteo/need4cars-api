import prisma from "../config/prisma";

class PackageServices {
  async getEventPackages(_event_id: number) {
    try {
      return await prisma.package.findMany({
        where: {
          event_id: _event_id,
        },
      });
    } catch (error) {
      console.error("Error fetching package using event id.", error);
      throw new Error("Unable to retrieve the package.");
    }
  }
  async checkPackageExists(_package_id: number) {
    try {
      return !!(await prisma.package.findUnique({
        where: { id: _package_id },
      }));
    } catch (error) {
      console.error("Error fetching package by id:", error);
      throw new Error("Unable to retrieve the package.");
    }
  }
}

export default new PackageServices();
