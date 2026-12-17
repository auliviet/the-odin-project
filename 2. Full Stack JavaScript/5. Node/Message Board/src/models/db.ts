interface User {
  id: string;
  name: string;
  email?: string;
  age?: number;
  bio?: string;
}

export class DB {
  static users: User[] = [
    {
      id: "f727",
      name: "Amando",
      email: "amand0@hotmail.com",
      age: 32,
      bio: "Dedicated gamer who lives for epic quests, speedruns, and late-night boss battles. Whether exploring open worlds or competing online, gaming isn't just a hobby.",
    },
    {
      id: "dedf",
      name: "Charles",
      email: "carlito@hotmail.com",
      age: 45,
      bio: "Salsa dancer with rhythm in my soul. Passionate about the music, the moves, and the joy of every connection on the dance floor.",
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

  static async getAllUsers(query: string = "") {
    const filteredUsers = this.users.filter(
      (user) =>
        user.name.toLowerCase().includes(query?.toLowerCase()) ||
        user.email?.toLowerCase().includes(query?.toLowerCase()),
    );

    const users = filteredUsers.map((user) => ({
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

  static async editUser(id: string, { name, email, age, bio }: Partial<User>) {
    const index = this.users.findIndex((user) => user.id === id);
    this.users[index].name = name ?? "";
    this.users[index].email = email;
    this.users[index].age = age;
    this.users[index].bio = bio;
  }

  static async deleteUser(id: string) {
    const index = this.users.findIndex((user) => user.id === id);
    this.users.splice(index, 1);
  }
}
