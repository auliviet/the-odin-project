export class DB {
  static users = [
    {
      id: "f727",
      name: "Amando",
    },
    {
      id: "dedf",
      name: "Charles",
    },
  ];

  static messages = [
    {
      text: "Hi there!",
      userId: "f727",
      added: new Date(),
    },
    {
      text: "Hello World!",
      userId: "dedf",
      added: new Date(),
    },
    {
      text: "How are you?",
      userId: "f727",
      added: new Date(),
    },
    {
      text: "Good thanks!",
      userId: "dedf",
      added: new Date(),
    },
    {
      text: "And you?",
      userId: "dedf",
      added: new Date(),
    },
    {
      text: "Not too bad",
      userId: "f727",
      added: new Date(),
    },
    {
      text: "Great!",
      userId: "dedf",
      added: new Date(),
    },
  ];

  static async getAllMessages() {
    return this.messages;
  }

  static async getMessagesFromUser(id: string) {
    return this.messages.filter((message) => message.userId === id);
  }

  static async addMessage(text: string, name: string) {
    let userId = this.users.find((user) => user.name === name)?.id;

    if (!userId) {
      userId = crypto.randomUUID().slice(0, 4);

      this.users.push({
        id: userId,
        name: name,
      });
    }

    this.messages.push({ text, userId, added: new Date() });
  }

  static async getAllUsers() {
    const users = this.users.map((user) => ({
      name: user.name,
      id: user.id,
      messagesCount: this.messages.filter((elem) => elem.userId === user.id)
        .length,
    }));

    return users;
  }

  static async getUser(id: string) {
    return this.users.find((user) => user.id === id);
  }

  static async editUser(id: string, name: string) {
    const index = this.users.findIndex((user) => user.id === id);
    this.users[index].name = name;
  }

  static async deleteUser(id: string) {
    const index = this.users.findIndex((user) => user.id === id);
    this.users.splice(index, 1);
  }
}
